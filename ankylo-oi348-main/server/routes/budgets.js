// Routes for /api/budgets.
// Each category can have one budget per month (UNIQUE in schema.sql). Spent amounts are calculated, not stored.

import express from 'express'
import db from '../db.js'

const router = express.Router()

const validatePeriod = (year, month) => {
  const validYear = Number.isInteger(Number(year)) && Number(year) >= 2000
  const validMonth = Number.isInteger(Number(month)) &&
    Number(month) >= 1 &&
    Number(month) <= 12

  return validYear && validMonth
}

// Carry the previous month's overall and category limits into a new month
router.post('/carry-forward/:year/:month', async (req, res) => {
  const { year, month } = req.params

  if (!validatePeriod(year, month)) {
    return res.status(400).json({ error: 'Invalid month or year' })
  }

  const targetYear = Number(year)
  const targetMonth = Number(month)

  // Work out the previous month, including the January-to-December transition
  const previousDate = new Date(targetYear, targetMonth - 2, 1)
  const previousYear = previousDate.getFullYear()
  const previousMonth = previousDate.getMonth() + 1

  const result = await db.transaction(async (tx) => {
    // Copy the overall monthly limit, if one exists.
    // Do not overwrite a limit that already exists for the target month.
    const overall = await tx.query(
      `INSERT INTO monthly_budgets (period_year, period_month, amount_limit)
       SELECT $1, $2, amount_limit
       FROM monthly_budgets
       WHERE period_year = $3 AND period_month = $4
       ON CONFLICT (period_month, period_year) DO NOTHING
       RETURNING *`,
      [targetYear, targetMonth, previousYear, previousMonth]
    )

    // Copy each category limit from the previous month.
    // Do not overwrite existing category limits.
    const categories = await tx.query(
      `INSERT INTO budgets (category_id, period_month, period_year, amount_limit)
       SELECT category_id, $1, $2, amount_limit
       FROM budgets
       WHERE period_month = $3 AND period_year = $4
       ON CONFLICT (category_id, period_month, period_year) DO NOTHING
       RETURNING *`,
      [targetMonth, targetYear, previousMonth, previousYear]
    )

    return {
      overallLimitCreated: overall.rows.length > 0,
      categoryLimitsCreated: categories.rows.length,
    }
  })

  res.json({
    message: 'Carry-forward completed',
    ...result,
  })
})

// GET the overall limit for a particular month
router.get('/overall/:year/:month', async (req, res) => {
  const { year, month } = req.params

  if (!validatePeriod(year, month)) {
    return res.status(400).json({ error: 'Invalid month or year' })
  }

  const result = await db.query(
    `SELECT * FROM monthly_budgets
     WHERE period_year = $1 AND period_month = $2`,
    [Number(year), Number(month)]
  )

  // No limit set for this month is a normal case, not an error, so send null instead of a 404
  res.json(result.rows[0] ?? null)
})

// Create or update the overall limit for a particular month
router.put('/overall/:year/:month', async (req, res) => {
  const { year, month } = req.params
  const { amount_limit } = req.body

  if (!validatePeriod(year, month)) {
    return res.status(400).json({ error: 'Invalid month or year' })
  }

  if (!Number.isFinite(amount_limit) || amount_limit <= 0) {
    return res.status(400).json({
      error: 'amount_limit must be a number above 0'
    })
  }

  const result = await db.query(
    `INSERT INTO monthly_budgets
       (period_year, period_month, amount_limit)
     VALUES ($1, $2, $3)
     ON CONFLICT (period_year, period_month)
     DO UPDATE SET amount_limit = EXCLUDED.amount_limit
     RETURNING *`,
    [Number(year), Number(month), amount_limit]
  )

  res.json(result.rows[0])
})

// GET /api/budgets: all budgets, by period
router.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM budgets ORDER BY period_year, period_month, id')
  res.json(result.rows)
})

// GET /api/budgets/:id: one budget, or 404 if no budget has that id
router.get('/:id', async (req, res) => {
  const result = await db.query('SELECT * FROM budgets WHERE id = $1', [req.params.id])  // $1 placeholder, never paste values into SQL
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Budget not found' })
  }
  res.json(result.rows[0])   // a single object, not an array
})

// Checks the fields shared by POST and PUT; returns an error message, or null if valid
const validateBudget = ({ category_id, period_month, period_year, amount_limit }) => {
  if (!category_id || !period_year || !(amount_limit > 0)) {
    return 'category_id, period_year and an amount_limit above 0 are required'
  }
  if (!(period_month >= 1 && period_month <= 12)) {
    return 'period_month must be between 1 and 12'
  }
  return null
}

// POST /api/budgets: create a monthly budget for a category.
// A second budget for the same category and month is rejected (UNIQUE in schema.sql).
router.post('/', async (req, res) => {
  const error = validateBudget(req.body)
  if (error) {
    return res.status(400).json({ error })
  }
  const { category_id, period_month, period_year, amount_limit } = req.body
  const result = await db.query(
    'INSERT INTO budgets (category_id, period_month, period_year, amount_limit) VALUES ($1, $2, $3, $4) RETURNING *',
    [category_id, period_month, period_year, amount_limit]
  )
  res.status(201).json(result.rows[0])
})

// PUT /api/budgets/:id: edit a budget
router.put('/:id', async (req, res) => {
  const error = validateBudget(req.body)
  if (error) {
    return res.status(400).json({ error })
  }
  const { category_id, period_month, period_year, amount_limit } = req.body
  const result = await db.query(
    'UPDATE budgets SET category_id = $1, period_month = $2, period_year = $3, amount_limit = $4 WHERE id = $5 RETURNING *',
    [category_id, period_month, period_year, amount_limit, req.params.id]
  )
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Budget not found' })
  }
  res.json(result.rows[0])
})

// DELETE /api/budgets/:id: remove a budget (nothing else references budgets)
router.delete('/:id', async (req, res) => {
  const result = await db.query('DELETE FROM budgets WHERE id = $1 RETURNING id', [req.params.id])
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Budget not found' })
  }
  res.status(204).end()
})

export default router
