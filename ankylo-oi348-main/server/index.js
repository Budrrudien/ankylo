// Entry point for the Ankylo backend: sets up Express, connects the routes and starts the server.

import express from 'express';
import cors from 'cors';
import db from './db.js';
import accountsRouter from './routes/accounts.js'
import categoriesRouter from './routes/categories.js'
import transactionsRouter from './routes/transactions.js'
import budgetsRouter from './routes/budgets.js'
import goalsRouter from './routes/goals.js'
import tagsRouter from './routes/tags.js'
import transactionTagsRouter from './routes/transactionTags.js'
import transfersRouter from './routes/transfers.js'

const app = express()

app.use(cors()); // allow the React app (a different port) to call this API
app.use(express.json())

app.get('/api/health', async (req, res) => {
  const result = await db.query('SELECT COUNT(*) FROM accounts')
  res.json({ status: 'ok', accounts: result.rows[0].count })
})

// One router per resource; each file handles every URL under its path
app.use('/api/accounts', accountsRouter)
app.use('/api/categories', categoriesRouter)
app.use('/api/transactions', transactionsRouter)
app.use('/api/budgets', budgetsRouter)
app.use('/api/goals', goalsRouter)
app.use('/api/tags', tagsRouter)
app.use('/api/transaction_tags', transactionTagsRouter)
app.use('/api/transfers', transfersRouter)

// Error handler: runs when any route throws. Turns database errors into clear JSON
// messages instead of Express's default HTML error page.
app.use((error, req, res, next) => {
  if (error.code === '23505') {          // unique violation, e.g. a duplicate budget or tag name
    return res.status(400).json({ error: 'That already exists' })
  }
  if (error.code === '23503') {          // foreign key violation, e.g. an account id that doesn't exist
    return res.status(400).json({ error: 'A linked record does not exist' })
  }
  if (error.code?.startsWith('22') || error.code === '23514') {   // bad data (wrong type, invalid date...), or a CHECK rule failed
    return res.status(400).json({ error: 'Invalid input' })
  }
  console.error(error)                   // anything else is a server bug: log it for debugging
  res.status(500).json({ error: 'Something went wrong on the server' })
})

const PORT = 3002
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
