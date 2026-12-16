// Routes for /api/tags.
// Tags are linked to transactions through the transaction_tags table (see transactionTags.js).

import express from 'express'
import db from '../db.js'

const router = express.Router()

// GET /api/tags: all tags, alphabetical
router.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM tags ORDER BY name')
  res.json(result.rows)
})

// GET /api/tags/:id: one tag, or 404 if no tag has that id
router.get('/:id', async (req, res) => {
  const result = await db.query('SELECT * FROM tags WHERE id = $1', [req.params.id])  // $1 placeholder, never paste values into SQL
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Tag not found' })
  }
  res.json(result.rows[0])   // a single object, not an array
})

// POST /api/tags: create a tag. color is optional; names must be unique (UNIQUE in schema.sql).
router.post('/', async (req, res) => {
  const { name, color = null } = req.body
  if (!name) {
    return res.status(400).json({ error: 'name is required' })
  }
  const result = await db.query(
    'INSERT INTO tags (name, color) VALUES ($1, $2) RETURNING *',
    [name, color]
  )
  res.status(201).json(result.rows[0])
})

// PUT /api/tags/:id: rename a tag or change its colour
router.put('/:id', async (req, res) => {
  const { name, color = null } = req.body
  if (!name) {
    return res.status(400).json({ error: 'name is required' })
  }
  const result = await db.query(
    'UPDATE tags SET name = $1, color = $2 WHERE id = $3 RETURNING *',
    [name, color, req.params.id]
  )
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Tag not found' })
  }
  res.json(result.rows[0])
})

// DELETE /api/tags/:id: delete a tag. Its links to transactions are removed automatically
// (ON DELETE CASCADE); the transactions themselves are kept.
router.delete('/:id', async (req, res) => {
  const result = await db.query('DELETE FROM tags WHERE id = $1 RETURNING id', [req.params.id])
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Tag not found' })
  }
  res.status(204).end()
})

export default router
