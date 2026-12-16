// Routes for /api/transaction_tags.
// Link table between transactions and tags (many-to-many). Each row is one tag on one transaction.
// There is no single id: the primary key is the pair (transaction_id, tag_id).

import express from 'express'
import db from '../db.js'

const router = express.Router()

// GET /api/transaction_tags: every transaction-tag link
router.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM transaction_tags ORDER BY transaction_id, tag_id')
  res.json(result.rows)
})

// POST /api/transaction_tags: put a tag on a transaction.
// Adding the same tag twice is rejected by the composite primary key.
router.post('/', async (req, res) => {
  const { transaction_id, tag_id } = req.body
  if (!transaction_id || !tag_id) {
    return res.status(400).json({ error: 'transaction_id and tag_id are required' })
  }
  const result = await db.query(
    'INSERT INTO transaction_tags (transaction_id, tag_id) VALUES ($1, $2) RETURNING *',
    [transaction_id, tag_id]
  )
  res.status(201).json(result.rows[0])
})

// DELETE /api/transaction_tags/:transactionId/:tagId: take a tag off a transaction.
// Both ids are in the URL because together they are the primary key.
router.delete('/:transactionId/:tagId', async (req, res) => {
  const result = await db.query(
    'DELETE FROM transaction_tags WHERE transaction_id = $1 AND tag_id = $2 RETURNING transaction_id',
    [req.params.transactionId, req.params.tagId]
  )
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'That tag is not on that transaction' })
  }
  res.status(204).end()
})

export default router
