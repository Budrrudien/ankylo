import { useState, useEffect } from "react"
import {
  Box,
  Typography,
  LinearProgress,
  TextField,
  Button,
  IconButton,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material'

import {
  ChevronLeft,
  ChevronRight
} from '@mui/icons-material'

import budgetService from '../services/budgets'
import transactionService from '../services/transactions'
import categoryService from '../services/categories'
import ButtonAppBar from "../components/ButtonAppBar"
import formatAmount from '../utils/formatAmount'

// Budgets page: shows one month at a time with an overall monthly limit and a limit per expense category.
// Spending is worked out here from the transactions, and limits are saved through the budgets API.
const Budgets = () => {
  const [budgets, setBudgets] = useState([])
  const [transactions, setTransactions] = useState([])
  const [categories, setCategories] = useState([])
  // The month being viewed (starts on the current month). Month is 1 to 12
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1)
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  // null means no overall limit has been set for the selected month
  const [overallLimit, setOverallLimit] = useState(null)
  // State for the overall limit dialog (open, typed value, saving)
  const [dialog, setDialog] = useState(false)
  const [limit, setLimit] = useState('')
  const [saving, setSaving] = useState(false)
  // State for the category limit dialog: the category being edited, the typed limit, and the id of its existing budget
  const [catDialog, setCatDialog] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [catLimit, setCatLimit] = useState('')
  const [catBudget, setCatBudget] = useState(null)

  const [error, setError] = useState('')

  // Load all budgets, transactions and categories once, when the page opens
  useEffect(() => {
    Promise.all([
      budgetService.getAll(),
      transactionService.getAll(),
      categoryService.getAll(),
    ])
      .then(([initialBudgets, initialTransactions, initialCategories]) => {    //Runs when requests work and are successful
        setBudgets(initialBudgets)
        setTransactions(initialTransactions)
        setCategories(initialCategories)
      })

      .catch(() => {                                                            // Runs if there is an error or something gpes wrong
        setError('Unable to load budget information')
      })

  }, [])

  // Load the overall limit again whenever the month changes. The API sends null when no limit is set for that month
  useEffect(() => {
    budgetService.getOverall(selectedYear, selectedMonth)
      .then(data => {
        setOverallLimit(data ? data.amount_limit : null)
      })

      .catch(() => {
        setError('Unable to load the overall monthly limit')
      })
  }, [selectedYear, selectedMonth])

  // Only the transactions in the selected month (the date is YYYY-MM-DD, so split it into year and month)
  const monthlyTransactions = transactions.filter(transaction => {
    const transactionDate = transaction.date.slice(0, 10)
    const [year, month] = transactionDate.split('-').map(Number)

    return year === selectedYear && month === selectedMonth
  })

  // Total spent this month, counting expense transactions only (we ignore income here)
  const totalSpent = monthlyTransactions.reduce((total, transaction) => {
    const category = categories.find(
      category => category.id === transaction.category_id
    )

    if (category && category.type === 'expense') {
      return total + Number(transaction.amount)
    }

    return total
  }, 0)

  //Get the expense categories only to be displayed on the budgets page

  const expenseCategories = categories.filter(
    category => category.type === 'expense' && !category.is_archived
  )

  // Money left under the overall limit (null if no limit is set)
  const remaining = overallLimit === null
    ? null
    : Number(overallLimit) - totalSpent

  // Percentage of the overall limit used, which drives the progress bar. 0 if there is no limit
  const budgetPercent = Number(overallLimit) > 0
    ? (totalSpent / Number(overallLimit)) * 100
    : 0

  // Formats a number as rand, the same way as the other pages (negatives show as -R 229,00)
  const formatCurrency = amount => formatAmount(Number(amount))

  // Go back one month. From January, wrap to December of the previous year
  const handlePrevMonth = () => {
    if (selectedMonth === 1) {
      setSelectedMonth(12)
      setSelectedYear(selectedYear - 1)
    }
    else {
      setSelectedMonth(selectedMonth - 1)
    }
  }

  // Go forward one month. From December, wrap to January of the next year
  const handleNextMonth = () => {
    if (selectedMonth === 12) {
      setSelectedMonth(1)
      setSelectedYear(selectedYear + 1)
    }
    else {
      setSelectedMonth(selectedMonth + 1)
    }
  }

  // Open the overall limit dialog, filled with the current limit if there is one
  const handleDialog = () => {
    setLimit(
      overallLimit === null
        ? ''
        : String(overallLimit)
    )
    setDialog(true)
  }

  // Open the category limit dialog for one category. If it already has a budget this month we edit it, otherwise we create one
  const handleCatDialog = (category, categoryBudget) => {
    setSelectedCategory(category)
    setCatBudget(categoryBudget ? categoryBudget.id : null)
    setCatLimit(
      categoryBudget ? String(categoryBudget.amount_limit) : ''
    )
    setError('')
    setCatDialog(true)
  }

  // Validate and save the overall monthly limit (one per month, so the API replaces any existing one)
  const handleNewLimit = (event) => {
    event.preventDefault()

    const amount = Number(limit)

    if (
      limit.trim() === '' ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      setError('Please enter an amount greater than 0')
      return
    }

    setSaving(true)
    setError('')

    budgetService
      .saveOverall(selectedYear, selectedMonth, amount)
      .then(data => {
        setOverallLimit(data.amount_limit)
        setDialog(false)
      })

      .catch(() => {
        setError('Unable to save the monthly limit')
      })

      .finally(() => {
        setSaving(false)
      })
  }

  // Validate and save a category limit: update it if the category already has a budget this month, otherwise create one.
  // Then reload all budgets so the page shows the saved values
  const handleNewCatLimit = (event) => {
    event.preventDefault()

    const amount = Number(catLimit)

    if (
      catLimit.trim() === '' ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      setError('Please enter an amount greater than 0')
      return
    }

    if (!selectedCategory) {
      setError('Please select a category')
      return
    }

    const newCatBudget = {
      category_id: selectedCategory.id,
      period_month: selectedMonth,
      period_year: selectedYear,
      amount_limit: amount
    }

    setSaving(true)
    setError('')

    const saveRequest = catBudget
      ? budgetService.update(catBudget, newCatBudget)
      : budgetService.create(newCatBudget)

    saveRequest
      .then(() => budgetService.getAll())
      .then(updatedBudgets => {
        setBudgets(updatedBudgets)
        setCatDialog(false)
        setCatLimit('')
        setCatBudget(null)
      })

      .catch(() => {
        setError('Unable to save the category budget')
      })

      .finally(() => {
        setSaving(false)
      })
  }

  // Delete the category's budget for this month, then reload the budgets
  const handleRemoveCatLimit = () => {
    if (!catBudget) return

    setSaving(true)
    setError('')

    budgetService.remove(catBudget)
      .then(() => budgetService.getAll())
      .then(updatedBudgets => {
        setBudgets(updatedBudgets)
        setCatDialog(false)
        setCatLimit('')
        setCatBudget(null)
      })

      .catch(() => {
        setError('Unable to remove the category budget')
      })

      .finally(() => {
        setSaving(false)
      })
  }

  return (
    <Box>
      <ButtonAppBar
        title="Budgets"
        buttonText="Edit Monthly Budget"
        onButtonClick={handleDialog} />

      {/* Monthly Overview card */}

      <Card sx={{ m: 3, borderRadius: 3 }}>
        <CardContent sx={{ p: 3 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              mb: 3
            }}>
            <Box>
              <Typography variant="h6" fontWeight="bold">
                Monthly Overview
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mt: 1
                }}>

                <IconButton
                  onClick={handlePrevMonth}
                  aria-label="Previous Month">
                  <ChevronLeft />
                </IconButton>

                <Typography color="text.secondary">
                  {new Date(selectedYear, selectedMonth - 1)
                    .toLocaleString('en-ZA', {
                      month: 'long',
                      year: 'numeric'
                    })
                  }
                </Typography>

                <IconButton
                  onClick={handleNextMonth}
                  aria-label="Next Month">
                  <ChevronRight />
                </IconButton>

              </Box>
            </Box>

            <Box sx={{ display: 'flex', gap: 4 }}>
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant='caption' color="text.secondary">
                  TOTAL BUDGETED
                </Typography>

                <Typography variant="h6" fontWeight="bold">
                  {overallLimit === null
                    ? 'Not Set'
                    : formatCurrency(overallLimit)}
                </Typography>
              </Box>

              <Box sx={{ textAlign: 'right' }}>
                <Typography variant='caption' color='text.secondary'>
                  TOTAL SPENT
                </Typography>

                <Typography variant='h6' fontWeight='bold'>
                  {formatCurrency(totalSpent)}
                </Typography>
              </Box>
            </Box>
          </Box>

          <Box sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 1
          }}>
            <Typography variant="body2">
              {overallLimit === null
                ? 'Set monthly limit to track your spending'
                : `${Math.round(budgetPercent)}% of monthly budget used`
              }
            </Typography>

            <Typography variant="body2">
              {remaining === null
                ? ''
                : `${formatCurrency(remaining)} remaining`
              }
            </Typography>

          </Box>

          <LinearProgress
            variant='determinate'
            value={overallLimit === null
              ? 0
              : Math.min(Math.max(budgetPercent, 0), 100)
            }
            sx={{
              height: 10,
              borderRadius: 5,
              backgroundColor: '#eeeeee',
              '& .MuiLinearProgress-bar': {
                backgroundColor: '#222222',
                borderRadius: 5
              }
            }} />

        </CardContent>
      </Card>

      <Typography variant="h6" fontWeight="bold" sx={{ mx: 3, mt: 4, mb: 2 }}>
        Category Budgets
      </Typography>

      <Box sx={{ mx: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {/* One card per expense category, with its spending, limit and progress for the selected month */}
        {expenseCategories.map(category => {
          const categorySpent = monthlyTransactions
            .filter(transaction => transaction.category_id === category.id)
            .reduce((total, transaction) => total + Number(transaction.amount), 0)

          // This category's budget for the selected month (undefined if no limit is set)
          const categoryBudget = budgets.find(budget =>
            budget.category_id === category.id &&
            budget.period_month === selectedMonth &&
            budget.period_year === selectedYear
          )

          const categoryLimit = categoryBudget
            ? Number(categoryBudget.amount_limit)
            : null

          const categoryRemaining = categoryLimit === null
            ? null
            : categoryLimit - categorySpent

          // Percentage of this category's limit used. Over 100 means over budget, and the bar turns red
          const categoryPercent = categoryLimit > 0
            ? (categorySpent / categoryLimit) * 100
            : 0

          return (

            <Card key={category.id} sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="subtitle1" fontWeight="bold">
                  <strong>{category.name}</strong>
                </Typography>

                <Button variant="outlined"
                  size="small"
                  onClick={() => handleCatDialog(category, categoryBudget)}>
                  {categoryBudget ? 'Edit Limit' : 'Set Limit'}
                </Button>

                <Typography color="text.secondary" variant="body2" sx={{ mt: 1 }}>
                  Spent: <Box component="span" sx={{ color: 'error.main' }}>
                    {formatCurrency(categorySpent)}
                  </Box>
                </Typography>
                {categoryLimit === null ? (
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    No Limit set
                  </Typography>
                ) : (
                  <>
                    <Typography variant="body2" sx={{ mt: 1 }}>
                      Limit: <Box component="span" sx={{ color: "success.main" }}>
                        {formatCurrency(categoryLimit)}
                      </Box>
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      <strong>{formatCurrency(categoryRemaining)} remaining</strong>
                    </Typography>

                    {categoryLimit !== null && (
                      <> <Typography variant="caption"
                        color="text.secondary"
                        sx={{ display: 'block', mt: 1, textAlign: 'right' }}>
                        {Math.round(categoryPercent)} % of budget used
                      </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={Math.min(Math.max(categoryPercent, 0), 100)}
                          sx={{
                            mt: 2,
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: '#eeeeee',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: categoryPercent > 100
                                ? '#d32f2f'
                                : '#A9A9A9',
                              borderRadius: 4,
                            },
                          }} />
                      </>
                    )}
                  </>
                )
                }
              </CardContent>
            </Card>
          )
        })}
      </Box>

      {/* Dialog for setting the overall monthly limit */}
      <Dialog
        open={dialog}
        onClose={() => setDialog(false)}
        fullWidth
        maxWidth="xs">
        <DialogTitle>Edit Monthly Budget</DialogTitle>

        <Box component="form" onSubmit={handleNewLimit}>
          <DialogContent>
            <Typography color="text.secondary" sx={{ mb: 2 }}>
              {new Date(selectedYear, selectedMonth - 1)
                .toLocaleString('en-ZA', {
                  month: 'long',
                  year: 'numeric'
                })
              }
            </Typography>

            <Typography sx={{ mb: 2 }}>
              Current Limit: {
                overallLimit === null
                  ? 'No limit set'
                  : formatCurrency(overallLimit)
              }
            </Typography>

            {error && <Typography sx={{ color: 'error.main', mb: 1 }}>{error}</Typography>}

            <TextField
              label="New monthly limit (R)"
              type="number"
              value={limit}
              onChange={event => setLimit(event.target.value)}
              slotProps={{ htmlInput: { min: 0.01, step: 0.01 } }}
              required
              fullWidth
            />

          </DialogContent>

          <DialogActions sx={{ p: 3, pt: 1 }}>
            <Button
              onClick={() => setDialog(false)}
              disabled={saving}>
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              disabled={saving}>
              {saving
                ? 'Saving...'
                : "Save Changes"}
            </Button>
          </DialogActions>
        </Box>

      </Dialog>

      {/* Dialog for setting, editing or removing a category limit */}
      <Dialog open={catDialog}
        onClose={() => setCatDialog(false)}>
        <DialogTitle>
          {catBudget ? 'Edit Category Budget' : 'Set Category Budget'}
          {selectedCategory && ` - ${selectedCategory.name}`}
        </DialogTitle>

        <Box component="form" onSubmit={handleNewCatLimit}>
          <DialogContent>
            {error && <Typography sx={{ color: 'error.main', mb: 1 }}>{error}</Typography>}
            <TextField autoFocus
              margin="dense"
              label="Monthly Spending Limit"
              type="number"
              fullWidth
              required
              slotProps={{ htmlInput: { min: 0.01, step: 0.01 } }}
              value={catLimit}
              onChange={(event) => setCatLimit(event.target.value)}
            />
          </DialogContent>

          <DialogActions>
            <Button onClick={() => setCatDialog(false)}
              disabled={saving}>
              Cancel
            </Button>

            {catBudget && (
              <Button
                color="error"
                onClick={handleRemoveCatLimit}
                disabled={saving}>
                Remove Limit
              </Button>
            )}

            <Button
              type={"submit"}
              variant="contained"
              disabled={saving}
            >
              {saving ? 'Saving...' : 'Save Limit'}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>

    </Box>
  )
}

export default Budgets
