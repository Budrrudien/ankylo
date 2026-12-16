// Routes for /api/accounts.
// Accounts are archived (is_archived), never deleted, because transactions reference them.

import express from 'express'
import db from '../db.js'

const router = express.Router()

// GET /api/accounts: all accounts, in the order they were created
router.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM accounts ORDER BY id')
  res.json(result.rows)
})

// GET /api/accounts/:id: one account, or 404 if no account has that id
router.get('/:id', async (req, res) => {
  const result = await db.query('SELECT * FROM accounts WHERE id = $1', [req.params.id])  // $1 placeholder, never paste values into SQL
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Account not found' })
  }
  res.json(result.rows[0])   // a single object, not an array
})

// POST /api/accounts: create an account. current_balance is the opening balance (defaults to 0).
router.post('/', async (req, res) => {
  const { name, type, current_balance = 0 } = req.body
  if (!name || !type || !Number.isFinite(Number(current_balance))) {
    return res.status(400).json({ error: 'name and type are required, and current_balance must be a number' })
  }
  const result = await db.query(
    'INSERT INTO accounts (name, type, current_balance) VALUES ($1, $2, $3) RETURNING *',
    [name, type, current_balance]
  )
  res.status(201).json(result.rows[0])
})

// PUT /api/accounts/:id: edit an account's name and type, or archive it (is_archived: true).
// current_balance is NOT editable here: it only changes through transactions and transfers.
router.put('/:id', async (req, res) => {
  const { name, type, is_archived = false } = req.body
  if (!name || !type) {
    return res.status(400).json({ error: 'name and type are required' })
  }
  const result = await db.query(
    'UPDATE accounts SET name = $1, type = $2, is_archived = $3 WHERE id = $4 RETURNING *',
    [name, type, Boolean(is_archived), req.params.id]
  )
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Account not found' })
  }
  res.json(result.rows[0])
})

export default router
