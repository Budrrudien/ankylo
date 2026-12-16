import { useState, useEffect } from 'react'
import transactionService from '../services/transactions'
import accountService from '../services/accounts'
import categoryService from '../services/categories'
import {
  Box, Container, Typography, Paper,
  TableContainer, Table, TableHead, TableBody, TableRow, TableCell,
  Button, Chip,
  Dialog, DialogTitle, DialogContent,
  Stack, TextField, MenuItem
} from '@mui/material'
import TransactionForm from '../components/TransactionForm'
import ButtonAppBar from '../components/ButtonAppBar'
import tagService from '../services/tags'
import transactionTagService from '../services/transactionTags'
import TagManager from '../components/TagManager'
import ConfirmDialog from '../components/ConfirmDialog'

// ZA rand formatting default
const money = (amount) =>
  new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(amount)

const Transactions = () => {
  // Define state variables for transactions, accounts, and categories
  const [transactions, setTransactions] = useState([])
  useEffect(() => {
    transactionService
      .getAll()
      .then(initialTransactions => setTransactions(initialTransactions))
  }, [])

  const [accounts, setAccounts] = useState([])
  useEffect(() => {
    accountService
      .getAll()
      .then(initialAccounts => setAccounts(initialAccounts))
  }, [])


  const [categories, setCategories] = useState([])
  useEffect(() => {
    categoryService
      .getAll()
      .then(initialCategories => setCategories(initialCategories))
  }, [])

  const [tags, setTags] = useState([])
  useEffect(() => {
    tagService
      .getAll()
      .then(initialTags => setTags(initialTags))
  }, [])

  // each row is one link for transaction and tag ids: { transaction_id, tag_id }
  const [transactionTags, setTransactionTags] = useState([])
  useEffect(() => {
    transactionTagService
      .getAll()
      .then(initialLinks => setTransactionTags(initialLinks))
  }, [])

  const [editingTransaction, setEditingTransaction] = useState(null)

  const [showForm, setShowForm] = useState(false)   // form starts hidden

  const [transactionToDelete, setTransactionToDelete] = useState(null)

  const [selectedTagId, setSelectedTagId] = useState('')   // '' means no filter

  const closeForm = () => {
    setShowForm(false)
    setEditingTransaction(null)
  }

  const handleTransactionAdded = (newTransaction, tagIds) => {
    return transactionService
      .create(newTransaction)
      .then(savedTransaction => {
        setTransactions(transactions.concat(savedTransaction))
        // one link row per picked tag
        return Promise.all(
          tagIds.map(tagId =>
            transactionTagService.create({ transaction_id: savedTransaction.id, tag_id: tagId })
          )
        )
      })
      .then(() => transactionTagService.getAll())
      .then(links => {
        setTransactionTags(links)
        setShowForm(false)
      })
  }

  const handleTransactionUpdated = (changedTransaction, tagIds) => {
    const currentIds = tagsFor(editingTransaction.id).map(tag => tag.id)
    const toAdd = tagIds.filter(id => !currentIds.includes(id))
    const toRemove = currentIds.filter(id => !tagIds.includes(id))

    return transactionService
      .update(editingTransaction.id, changedTransaction)
      .then(savedTransaction => {
        setTransactions(transactions.map(t =>
          t.id === savedTransaction.id ? savedTransaction : t
        ))
        return Promise.all([
          ...toAdd.map(tagId =>
            transactionTagService.create({ transaction_id: savedTransaction.id, tag_id: tagId })
          ),
          ...toRemove.map(tagId =>
            transactionTagService.remove(savedTransaction.id, tagId)
          ),
        ])
      })
      .then(() => transactionTagService.getAll())
      .then(links => {
        setTransactionTags(links)
        setEditingTransaction(null)
      })
  }


  const handleTransactionDeleted = (transaction) => {
    return transactionService
      .remove(transaction.id)
      .then(() => {
        setTransactions(transactions.filter(t => t.id !== transaction.id))
      })
  }

  //totals for each category type ('income' v 'expense')
  const totalOfType = (type) => transactions
    .filter(t => categories.find(c => c.id === t.category_id)?.type === type)
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = totalOfType('expense')
  const totalIncome = totalOfType('income')

  //Expense category showing the highest total
  const topCategory = categories
    .filter(c => c.type === 'expense')
    .map(c => ({
      name: c.name,
      total: transactions
        .filter(t => t.category_id === c.id)
        .reduce((sum, t) => sum + t.amount, 0),
    }))
    .sort((a, b) => b.total - a.total)[0] //biggest first

  // the tags on one transaction find its links and look it up
  const tagsFor = (transactionId) => transactionTags
    .filter(link => link.transaction_id === transactionId)
    .map(link => tags.find(tag => tag.id === link.tag_id))
    .filter(Boolean)

  // newest first: dates are YYYY-MM-DD strings
  const sortedTransactions = [...transactions].sort(
    (a, b) => b.date.localeCompare(a.date) || b.id - a.id
  )

  // only the rows that carry the chosen tag
  // If the filtered tag was deleted, fall back to "All tags"
  const activeTagId = tags.some(tag => tag.id === selectedTagId) ? selectedTagId : ''

  const visibleTransactions = activeTagId === ''
    ? sortedTransactions
    : sortedTransactions.filter(t => tagsFor(t.id).some(tag => tag.id === activeTagId))

  return (
    <Box>

      <ButtonAppBar
        title='Transactions'
        buttonText='Add transaction'
        onButtonClick={() => setShowForm(true)} />



      <Container maxWidth="lg" sx={{ py: 3 }}>
        {/* Summary cards */}
        <Box sx={{ display: 'grid', gap: 2, mb: 3, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>Total Expenses</Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'error.main' }}>{money(totalExpenses)}</Typography>
          </Paper>
          <Paper sx={{ p: 2 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>Total Income</Typography>
            <Typography variant="h5" sx={{ fontWeight: 700, color: 'success.main' }}>{money(totalIncome)}</Typography>
          </Paper>
          <Paper sx={{ p: 2 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>Top Category</Typography>
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              {topCategory?.total > 0 ? topCategory.name : '-'}
            </Typography>
          </Paper>
        </Box>


        <ConfirmDialog
          open={Boolean(transactionToDelete)}
          title="Delete transaction?"
          message={`"${transactionToDelete?.description}" will be permanently deleted.`}
          onConfirm={() => {
            handleTransactionDeleted(transactionToDelete)
            setTransactionToDelete(null)
          }}
          onCancel={() => setTransactionToDelete(null)}
        />

        <Dialog open={showForm || Boolean(editingTransaction)} onClose={closeForm} fullWidth maxWidth="sm">
          <DialogTitle sx={{ fontWeight: 'bold' }}>
            {editingTransaction ? 'Edit transaction' : 'Add transaction'}
          </DialogTitle>
          <DialogContent>
            <TransactionForm
              key={editingTransaction?.id ?? 'new'}
              accounts={accounts}
              categories={categories}
              tags={tags}
              selectedTagIds={editingTransaction ? tagsFor(editingTransaction.id).map(tag => tag.id) : []}
              editingTransaction={editingTransaction}
              onSubmit={editingTransaction ? handleTransactionUpdated : handleTransactionAdded}
              onCancel={closeForm}
            />
          </DialogContent>
        </Dialog>

        <Box sx={{ mb: 3 }}>
          <TagManager tags={tags} setTags={setTags} />
        </Box>

        <Paper sx={{ overflow: 'hidden' }}>
          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>Transaction History</Typography>
            <TextField
              select
              size="small"
              label="Filter by tag"
              value={activeTagId}
              onChange={(e) => setSelectedTagId(e.target.value)}
              sx={{ minWidth: 180 }}
              slotProps={{ select: { displayEmpty: true }, inputLabel: { shrink: true } }}
            >
              <MenuItem value="">All tags</MenuItem>
              {tags.map(tag => (
                <MenuItem key={tag.id} value={tag.id}>#{tag.name}</MenuItem>
              ))}
            </TextField>
          </Stack>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: 'grey.100' }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Description</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Category</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Tags</TableCell>
                  <TableCell sx={{ fontWeight: 600, color: 'text.secondary' }}>Account</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600, color: 'text.secondary' }}>Amount</TableCell>
                  <TableCell />
                </TableRow>
              </TableHead>
              <TableBody>
                {visibleTransactions.map((transaction) => {
                  const account = accounts.find(acc => String(acc.id) === String(transaction.account_id))
                  const category = categories.find(cat => String(cat.id) === String(transaction.category_id))
                  const isExpense = category?.type === 'expense'
                  const formattedAmount = new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(transaction.amount)

                  return (
                    < TableRow key={transaction.id} >
                      <TableCell>{transaction.date}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>{transaction.description}</TableCell>
                      <TableCell>{category?.name}</TableCell>
                      <TableCell>
                        {tagsFor(transaction.id).map(tag => (
                          <Chip
                            key={tag.id}
                            label={`#${tag.name}`}
                            size="small"
                            variant="outlined"
                            sx={{ mr: 0.5, color: tag.color, borderColor: tag.color }}
                          />
                        ))}
                      </TableCell>
                      <TableCell>{account?.name}</TableCell>
                      <TableCell align="right"
                        sx={{ fontWeight: 600, color: isExpense ? 'error.main' : 'success.main' }}
                      >
                        {isExpense ? '-' : '+'}{formattedAmount}
                      </TableCell>
                      <TableCell align="right">
                        <Button size="small" onClick={() => setEditingTransaction(transaction)}>
                          Edit
                        </Button>
                        <Button size="small" color="error" onClick={() => setTransactionToDelete(transaction)}>
                          Delete
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

      </Container >
    </Box>
  )
}

export default Transactions