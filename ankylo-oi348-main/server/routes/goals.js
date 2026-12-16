// Routes for /api/goals.
// Each goal is linked to an account. Progress is calculated from the account, not stored.

import express from 'express'
import db from '../db.js'

const router = express.Router()

// GET /api/goals: all goals, nearest target date first
router.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM goals ORDER BY target_date, id')
  res.json(result.rows)
})

// GET /api/goals/:id: one goal, or 404 if no goal has that id
router.get('/:id', async (req, res) => {
  const result = await db.query('SELECT * FROM goals WHERE id = $1', [req.params.id])  // $1 placeholder, never paste values into SQL
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Goal not found' })
  }
  res.json(result.rows[0])   // a single object, not an array
})

// Checks the fields shared by POST and PUT; returns an error message, or null if valid
const validateGoal = ({ account_id, name, target_amount, target_date }) => {
  if (!account_id || !name || !target_date || !(target_amount > 0)) {
    return 'account_id, name, target_date and a target_amount above 0 are required'
  }
  return null
}

// POST /api/goals: create a savings goal linked to an account
router.post('/', async (req, res) => {
  const error = validateGoal(req.body)
  if (error) {
    return res.status(400).json({ error })
  }
  const { account_id, name, target_amount, target_date } = req.body
  const result = await db.query(
    'INSERT INTO goals (account_id, name, target_amount, target_date) VALUES ($1, $2, $3, $4) RETURNING *',
    [account_id, name, target_amount, target_date]
  )
  res.status(201).json(result.rows[0])
})

// PUT /api/goals/:id: edit a goal
router.put('/:id', async (req, res) => {
  const error = validateGoal(req.body)
  if (error) {
    return res.status(400).json({ error })
  }
  const { account_id, name, target_amount, target_date } = req.body
  const result = await db.query(
    'UPDATE goals SET account_id = $1, name = $2, target_amount = $3, target_date = $4 WHERE id = $5 RETURNING *',
    [account_id, name, target_amount, target_date, req.params.id]
  )
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Goal not found' })
  }
  res.json(result.rows[0])
})

// DELETE /api/goals/:id: goals are deleted fully, since nothing references them (A&D decision)
router.delete('/:id', async (req, res) => {
  const result = await db.query('DELETE FROM goals WHERE id = $1 RETURNING id', [req.params.id])
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Goal not found' })
  }
  res.status(204).end()
})

export default router
