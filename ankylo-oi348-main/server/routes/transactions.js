// Routes for /api/transactions.
// Amounts are stored unsigned; the sign (income or expense) is based on the category type

import express from 'express'
import db from '../db.js'

const router = express.Router()

// Works out how a transaction changes its account balance: + for income - for expense, null if doesnt exist
const balanceChange = async (category_id, amount) => {
  const result = await db.query('SELECT type FROM categories WHERE id = $1', [category_id])
  if (result.rows.length === 0) return null
  return result.rows[0].type === 'income' ? amount : -amount
}

// GET /api/transactions: all transactions, newest first
router.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM transactions ORDER BY date DESC, id DESC')
  res.json(result.rows)
})

// GET /api/transactions/:id: one transaction, or 404 if no transaction has that id
router.get('/:id', async (req, res) => {
  const result = await db.query('SELECT * FROM transactions WHERE id = $1', [req.params.id])  // $1 placeholder, never paste values into SQL
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Transaction not found' })
  }
  res.json(result.rows[0])
})

// POST /api/transactions: add a transaction and update its account balance.
router.post('/', async (req, res) => {
  const { date, amount, description, account_id, category_id } = req.body

  // Validate input
  if (!date || !description || !account_id || !category_id || !(amount > 0)) {
    return res.status(400).json({ error: 'date, description, account_id, category_id and an amount above 0 are required' })
  }

  const change = await balanceChange(category_id, amount)
  if (change === null) {
    return res.status(400).json({ error: 'Category does not exist' })
  }

  const newTransaction = await db.transaction(async (tx) => {
    const result = await tx.query(
      'INSERT INTO transactions (date, amount, description, account_id, category_id) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [date, amount, description, account_id, category_id]
    )
    await tx.query(
      'UPDATE accounts SET current_balance = current_balance + $1 WHERE id = $2',
      [change, account_id]
    )
    return result.rows[0]
  })

  res.status(201).json(newTransaction)
})

// PUT /api/transactions/:id: edit a transaction.
router.put('/:id', async (req, res) => {
  const { date, amount, description, account_id, category_id } = req.body
  if (!date || !description || !account_id || !category_id || !(amount > 0)) {
    return res.status(400).json({ error: 'date, description, account_id, category_id and an amount above 0 are required' })
  }

  const old = await db.query('SELECT * FROM transactions WHERE id = $1', [req.params.id])
  if (old.rows.length === 0) {
    return res.status(404).json({ error: 'Transaction not found' })
  }
  const oldTransaction = old.rows[0]
  const oldChange = await balanceChange(oldTransaction.category_id, oldTransaction.amount)
  const newChange = await balanceChange(category_id, amount)
  if (newChange === null) {
    return res.status(400).json({ error: 'Category does not exist' })
  }

  const updated = await db.transaction(async (tx) => {
    // 1. Undo the old effect
    await tx.query('UPDATE accounts SET current_balance = current_balance - $1 WHERE id = $2', [oldChange, oldTransaction.account_id])
    // 2. Save the new values
    const result = await tx.query(
      'UPDATE transactions SET date = $1, amount = $2, description = $3, account_id = $4, category_id = $5 WHERE id = $6 RETURNING *',
      [date, amount, description, account_id, category_id, req.params.id]
    )
    // 3. Apply the new effect
    await tx.query('UPDATE accounts SET current_balance = current_balance + $1 WHERE id = $2', [newChange, account_id])
    return result.rows[0]
  })

  res.json(updated)
})

// removes a transaction and undo its effect on the account balance.
// Its tag links are removed automatically (ON DELETE CASCADE in schema.sql).
router.delete('/:id', async (req, res) => {
  const old = await db.query('SELECT * FROM transactions WHERE id = $1', [req.params.id])
  if (old.rows.length === 0) {
    return res.status(404).json({ error: 'Transaction not found' })
  }
  const oldTransaction = old.rows[0]
  const oldChange = await balanceChange(oldTransaction.category_id, oldTransaction.amount)

  await db.transaction(async (tx) => {
    await tx.query('DELETE FROM transactions WHERE id = $1', [req.params.id])
    await tx.query('UPDATE accounts SET current_balance = current_balance - $1 WHERE id = $2', [oldChange, oldTransaction.account_id])
  })

  res.status(204).end()
})

export default router
