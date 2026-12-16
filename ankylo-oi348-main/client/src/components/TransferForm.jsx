import { useState } from 'react'
import { Box, Stack, TextField, Button, MenuItem } from '@mui/material'

// Today's date as YYYY-MM-DD, used as the default for the date field
const today = () => new Date().toLocaleDateString('en-CA')

// Starting form values.
const emptyForm = { date: today(), description: '', amount: '', source_account_id: '', destination_account_id: '' }

// Checks the form against the account balances. Returns an object of error messages.
const validate = (form, accounts) => {
  const errors = {}
  if (!form.description.trim()) errors.description = 'Description is required'

  const amount = Number(form.amount)
  // The dropdown stores the id as a string, so convert the account id to a string to match it
  const source = accounts.find(account => String(account.id) === form.source_account_id)
  if (form.amount === '' || isNaN(amount) || amount <= 0) {
    errors.amount = 'Amount must be greater than 0'
  // Reject a transfer bigger than the source balance, so an account can't go negative (the API checks this too)
  } else if (source && amount > Number(source.current_balance)) {
    errors.amount = 'Not enough funds in the From account'
  }

  if (!form.source_account_id) errors.source_account_id = 'From account is required'
  if (!form.destination_account_id) errors.destination_account_id = 'To account is required'
  // Money can't be moved from an account to itself
  if (form.source_account_id && form.source_account_id === form.destination_account_id) {
    errors.destination_account_id = 'Accounts must be different'
  }
  if (!form.date) errors.date = 'Date is required'

  return errors
}

const TransferForm = ({ accounts, onSubmit, onCancel }) => {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }
  const handleSubmit = (event) => {
    event.preventDefault()
    const newErrors = validate(form, accounts)
    setErrors(newErrors)
    // Stop here if there are any errors, to avoid sending errors to API
    if (Object.keys(newErrors).length > 0) return

    // The form holds everything as strings, but the APi expects to recieve numbers
    const newTransfer = {
      date: form.date,
      description: form.description.trim(),
      amount: Number(form.amount),
      source_account_id: Number(form.source_account_id),
      destination_account_id: Number(form.destination_account_id),
    }

    //Accounts.jsx saves the transfer, this form only collects it
    onSubmit(newTransfer)
  }

  // Archived accounts can't be used, so only show active accounts in the dropdowns
  const activeAccounts = accounts.filter(account => !account.is_archived)

  return (
    <Box component="form" onSubmit={handleSubmit}>
      <Stack spacing={2.5} sx={{ mt: 1 }}>
        <TextField
          label="Date"
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          fullWidth
          error={Boolean(errors.date)}
          helperText={errors.date}
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          label="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
          fullWidth
          error={Boolean(errors.description)}
          helperText={errors.description}
        />
        <TextField
          select
          label="From account"
          name="source_account_id"
          value={form.source_account_id}
          onChange={handleChange}
          fullWidth
          error={Boolean(errors.source_account_id)}
          helperText={errors.source_account_id}
        >
          {activeAccounts.map(account => (
            <MenuItem key={account.id} value={String(account.id)}>{account.name}</MenuItem>
          ))}
        </TextField>
        <TextField
          select
          label="To account"
          name="destination_account_id"
          value={form.destination_account_id}
          onChange={handleChange}
          fullWidth
          error={Boolean(errors.destination_account_id)}
          helperText={errors.destination_account_id}
        >
          {activeAccounts.map(account => (
            <MenuItem key={account.id} value={String(account.id)}>{account.name}</MenuItem>
          ))}
        </TextField>
        <TextField
          label="Amount"
          type="number"
          name="amount"
          value={form.amount}
          onChange={handleChange}
          fullWidth
          error={Boolean(errors.amount)}
          helperText={errors.amount}
        />
        <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
          <Button onClick={onCancel}>Cancel</Button>
          <Button type="submit" variant="contained">Add transfer</Button>
        </Stack>
      </Stack>
    </Box>
  )
}




export default TransferForm
