// Routes for /api/transfers.
// Transfers are immutable: a mistake is corrected with a reversing transfer, not an edit.

import express from 'express'
import db from '../db.js'

const router = express.Router()

// GET /api/transfers: all transfers, newest first
router.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM transfers ORDER BY date DESC, id DESC')
  res.json(result.rows)
})

// GET /api/transfers/:id: one transfer, or 404 if no transfer has that id
router.get('/:id', async (req, res) => {
  const result = await db.query('SELECT * FROM transfers WHERE id = $1', [req.params.id])  // $1 placeholder
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Transfer not found' })
  }
  res.json(result.rows[0])   // a single object
})

// POST /api/transfers: move money from one account to another.
// All three writes run in one database transaction, so money is never lost or created.
router.post('/', async (req, res) => {
  const { date, amount, description, source_account_id, destination_account_id } = req.body

  if (!date || !description || !source_account_id || !destination_account_id || !(amount > 0)) {
    return res.status(400).json({ error: 'date, description, both accounts and an amount above 0 are required' })
  }

  if (Number(source_account_id) === Number(destination_account_id)) {
    return res.status(400).json({ error: 'Source and destination accounts must be different' })
  }

  const newTransfer = await db.transaction(async (tx) => {
    const source = await tx.query('SELECT current_balance FROM accounts WHERE id = $1', [source_account_id])
    if (source.rows.length === 0 || Number(source.rows[0].current_balance) < amount) {
      return null
    }

    const result = await tx.query(
      'INSERT INTO transfers (date, amount, description, source_account_id, destination_account_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [date, amount, description, source_account_id, destination_account_id]
    )
    await tx.query('UPDATE accounts SET current_balance = current_balance - $1 WHERE id = $2', [amount, source_account_id])
    await tx.query('UPDATE accounts SET current_balance = current_balance + $1 WHERE id = $2', [amount, destination_account_id])
    return result.rows[0]
  })

  if (!newTransfer) {
    return res.status(400).json({ error: 'Source account not found or has insufficient funds' })
  }

  res.status(201).json(newTransfer)

})

export default router
