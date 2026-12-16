// Routes for /api/categories.
// Categories are archived (is_archived), never deleted, because transactions and budgets reference them.

import express from 'express'
import db from '../db.js'

const router = express.Router()

// GET /api/categories: all categories, in the order they were created
router.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM categories ORDER BY id')
  res.json(result.rows)
})

// GET /api/categories/:id: one category, or 404 if no category has that id
router.get('/:id', async (req, res) => {
  const result = await db.query('SELECT * FROM categories WHERE id = $1', [req.params.id])
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Category not found' })
  }
  res.json(result.rows[0])
})

// POST /api/categories: create a category. type must be 'income' or 'expense'.
router.post('/', async (req, res) => {
  const { name, type = 'expense' } = req.body

  // Validate that a category name is provided and the type is either income or expense
  if (!name || !['income', 'expense'].includes(type)) {
    return res.status(400).json({ error: "name is required and type must be 'income' or 'expense'" })
  }

  // A duplicate name is caught by the error handler in index.js (400 "That already exists")
  const result = await db.query(
    'INSERT INTO categories (name, type) VALUES ($1, $2) RETURNING *',
    [name, type]
  )
  res.status(201).json(result.rows[0])
})

// PUT /api/categories/:id: rename a category or archive it (is_archived: true).
router.put('/:id', async (req, res) => {
  const { name, is_archived = false } = req.body
  if (!name) {
    return res.status(400).json({ error: 'name is required' })
  }

  // Update only name and archived status, leaving the category type unchanged
  const result = await db.query(
    'UPDATE categories SET name = $1, is_archived = $2 WHERE id = $3 RETURNING *',
    [name, Boolean(is_archived), req.params.id]
  )

  // Return 404 if the category ID doesn't exist in the database
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Category not found' })
  }
  res.json(result.rows[0])
})

export default router