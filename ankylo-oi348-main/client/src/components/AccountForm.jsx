import { useState } from 'react'
import { Box, TextField, MenuItem, Button, Stack } from '@mui/material'

const AccountForm = ({ addAccount, onCancel }) => {
  const [name, setName] = useState('')
  const [type, setType] = useState('current')
  const [balance, setBalance] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!name.trim()) return alert('Please enter an account name.')
    if (!balance || isNaN(balance)) return alert('Please enter a valid balance.')

    addAccount({
      name: name.trim(),
      type,
      current_balance: Number(balance),
    })

    setName('')
    setType('current')
    setBalance('')
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ pt: 1 }}>
      <Stack spacing={2}>
        <TextField
          label="Account Name"
          size="small"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          select
          label="Account Type"
          size="small"
          fullWidth
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <MenuItem value="current">Current</MenuItem>
          <MenuItem value="savings">Savings</MenuItem>
          <MenuItem value="cash">Cash</MenuItem>
        </TextField>
        <TextField
          label="Starting Balance"
          type="number"
          size="small"
          fullWidth
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
        />
        <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
          <Button type="button" variant="outlined" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Create Account
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}

export default AccountForm