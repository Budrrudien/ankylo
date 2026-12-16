import { useState, useEffect } from 'react'
import accountService from '../services/accounts'
import transactionService from '../services/transactions'
import categoryService from '../services/categories'
import ButtonAppBar from '../components/ButtonAppBar'
import { Container, Box, Paper, Typography, Stack, LinearProgress, Table, TableBody, TableRow, TableCell, Button } from '@mui/material'
import budgetService from '../services/budgets'

const chartColors = ['#111111', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444']

// South African rand formatting
const money = (amount) =>
  new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(amount)

const Dashboard = ({ onNavigate }) => {  //onNavigate change to add the 'add transaction button' switch pages
  const [accounts, setAccounts] = useState([])
  useEffect(() => {
    accountService
      .getAll()
      .then(initialAccounts => setAccounts(initialAccounts))
  }, [])

  const [transactions, setTransactions] = useState([])
  useEffect(() => {
    transactionService
      .getAll()
      .then(initialTransactions => setTransactions(initialTransactions))
  }, [])

  const [categories, setCategories] = useState([])
  useEffect(() => {
    categoryService
      .getAll()
      .then(initialCategories => setCategories(initialCategories))
  }, [])

  const [budgets, setBudgets] = useState([])
  useEffect(() => {
    budgetService
      .getAll()
      .then(initialBudgets => setBudgets(initialBudgets))
  }, [])

  // Total balance across active accounts only (archived accounts don't count)
  const activeAccounts = accounts.filter(a => !a.is_archived)
  const totalBalance = activeAccounts.reduce(
    (sum, a) => sum + a.current_balance,
    0
  )

  // Show the current month, or the latest month with transactions if the current month has none
  const now = new Date()
  const currentPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
  const hasCurrent = transactions.some(t => t.date.startsWith(currentPrefix))
  const monthPrefix = hasCurrent || transactions.length === 0
    ? currentPrefix
    : transactions[0].date.slice(0, 7)   // transactions arrive newest first
  const [year, month] = monthPrefix.split('-').map(Number)
  const monthLabel = new Date(year, month - 1).toLocaleString('en-ZA', { month: 'long', year: 'numeric' })

  // This months transactions only
  const monthTransactions = transactions.filter(t => t.date.startsWith(monthPrefix))

  // Total for one category type ('income' or 'expense').
  const totalOfType = (type) => monthTransactions
    .filter(t => categories.find(c => c.id === t.category_id)?.type === type)   // look up each transaction's category
    .reduce((sum, t) => sum + t.amount, 0)

  const income = totalOfType('income')
  const expenses = totalOfType('expense')

  // This month's spending per expense category
  const spendingByCategory = categories
    .filter(c => c.type === 'expense')
    .map(c => ({
      id: c.id,
      name: c.name,
      total: monthTransactions
        .filter(t => t.category_id === c.id)
        .reduce((sum, t) => sum + t.amount, 0),
    }))
    .filter(row => row.total > 0)

  // Donut: each slice runs from the spending of the categories before it
  const slices = spendingByCategory.map((row, i) => {
    const before = spendingByCategory.slice(0, i).reduce((sum, r) => sum + r.total, 0)
    const startPercent = (before / expenses) * 100
    const endPercent = ((before + row.total) / expenses) * 100
    return `${chartColors[i % chartColors.length]} ${startPercent}% ${endPercent}%`
  })
  const donutBackground = slices.length > 0 ? `conic-gradient(${slices.join(', ')})` : '#e0e0e0'


  const recent = transactions.slice(0, 5)   // shows items 0 to 4

  // One row per budget set for the current month, with spending calculated
  const budgetRows = budgets
    .filter(b => b.period_month === month && b.period_year === year)
    .map(b => {

      const spent = monthTransactions
        .filter(t => t.category_id === b.category_id)
        .reduce((sum, t) => sum + t.amount, 0)

      return {
        id: b.id,
        name: categories.find(c => c.id === b.category_id)?.name,
        limit: b.amount_limit,
        spent,
        percent: Math.min((spent / b.amount_limit) * 100, 100),   // capped to prevent bar from overflowing weirdly
        over: spent > b.amount_limit,                              // true when its over the budget
      }
    })


  return (
    <Box>
      <ButtonAppBar title='Dashboard' />
      <Container maxWidth="lg" sx={{ py: 3 }}>

        {/* Top row: account cards (left), net worth and add button (right) */}
        <Box sx={{ display: 'grid', gap: 2, mb: 3, gridTemplateColumns: { xs: '1fr', md: '3fr 1fr' } }}>
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
            {activeAccounts.map(a => (
              <Paper key={a.id} sx={{ p: 2 }}>
                <Typography sx={{ textAlign: 'right', fontWeight: 600 }}>{a.name}</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, mt: 3 }}>{money(a.current_balance)}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', textTransform: 'capitalize' }}>{a.type}</Typography>
              </Paper>
            ))}
          </Box>
          <Stack spacing={2}>
            <Paper sx={{ p: 3, bgcolor: '#111', color: 'white' }}>
              <Typography variant="body2" sx={{ opacity: 0.7 }}>Total Net Worth</Typography>
              <Typography variant="h4" sx={{ fontWeight: 700 }}>{money(totalBalance)}</Typography>
            </Paper>
            <Button
              variant="contained"
              onClick={() => onNavigate('Transactions')}
              sx={{ bgcolor: '#111', py: 3, fontSize: 20, fontWeight: 700 }}
            >
              + Add Transaction
            </Button>
          </Stack>
        </Box>

        {/* Monthly spending: donut + legend */}
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>Monthly Spending</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {monthLabel} · Income {money(income)} · Spent {money(expenses)}
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={6} sx={{ justifyContent: 'center', alignItems: 'center', py: 2 }}>
            <Box sx={{ width: 220, height: 220, borderRadius: '50%', background: donutBackground, display: 'grid', placeItems: 'center' }}>
              <Box sx={{ width: 150, height: 150, borderRadius: '50%', bgcolor: 'background.paper' }} />
            </Box>
            <Stack spacing={1}>
              {spendingByCategory.length === 0 && (
                <Typography sx={{ color: 'text.secondary' }}>No spending this month.</Typography>
              )}
              {spendingByCategory.map((row, i) => (
                <Stack key={row.id} direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: chartColors[i % chartColors.length] }} />
                  <Typography sx={{ minWidth: 120 }}>{row.name}</Typography>
                  <Typography sx={{ fontWeight: 700 }}>{money(row.total)}</Typography>
                </Stack>
              ))}
            </Stack>
          </Stack>
        </Paper>

        {/* Budgets this month */}
        <Paper sx={{ p: 2, mb: 2 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>Budgets this month</Typography>
          <Stack spacing={2}>
            {budgetRows.length === 0 && (
              <Typography sx={{ color: 'text.secondary' }}>No budgets set for this month.</Typography>
            )}
            {budgetRows.map(row => (
              <Box key={row.id}>
                <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
                  <Typography>{row.name}</Typography>
                  <Typography sx={{ color: row.over ? 'error.main' : 'text.secondary' }}>
                    {money(row.spent)} / {money(row.limit)}{row.over && ' (over budget)'}
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={row.percent}
                  color={row.over ? 'error' : 'primary'}
                />
              </Box>
            ))}
          </Stack>
        </Paper>

        {/* Recent transactions */}
        <Paper sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ mb: 1 }}>Recent transactions</Typography>
          <Table size="small">
            <TableBody>
              {recent.map(t => {
                const category = categories.find(c => c.id === t.category_id)
                const isExpense = category?.type === 'expense'
                return (
                  <TableRow key={t.id}>
                    <TableCell>{t.date}</TableCell>
                    <TableCell>{t.description}</TableCell>
                    <TableCell>{category?.name}</TableCell>
                    <TableCell align="right" sx={{ color: isExpense ? 'error.main' : 'success.main' }}>
                      {isExpense ? '-' : '+'}{money(t.amount)}
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </Paper>

      </Container>
    </Box>
  )
}

export default Dashboard