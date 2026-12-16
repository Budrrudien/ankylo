import { useState } from 'react'
import { Box, TextField, MenuItem, Button, Stack } from '@mui/material'

const GoalForm = ({ addGoal, accounts, onCancel }) => {
  // Local state for each form field box
  const [name, setName] = useState('')
  const [target_amount, settarget_amount] = useState('')
  const [target_date, settarget_date] = useState('')
  const [account_id, setaccount_id] = useState('')

  // Handle form submission and run validation checks
  const handleSubmit = (event) => {
    // Prevent the default browser form reload behavior
    event.preventDefault()
    
    // Parse target amount into a numeric value for validation
    const parsedAmount = Number(target_amount)

    // Validation checks: check for non-empty name, positive number, valid date, and selected account
    if (!name.trim()) return alert('Please enter a goal name.')
    if (isNaN(parsedAmount) || parsedAmount <= 0)
      return alert('Please enter a valid target amount.')
    if (!target_date) return alert('Please select a target date.')
    if (!account_id) return alert('Please select a linked account.')

    // Call parent handler function to save new goal
    addGoal({
      name: name.trim(),
      target_amount: parsedAmount,
      target_date,
      account_id, // Keep string account ID intact to avoid type mismatch
    })

    // Reset input fields back to initial empty state after submission
    setName('')
    settarget_amount('')
    settarget_date('')
    setaccount_id('')
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ pt: 1 }}>
      <Stack spacing={2}>
        {/* Input box for goal title/name */}
        <TextField
          label="Goal Name"
          size="small"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {/* Input box for numeric target financial amount */}
        <TextField
          label="Target Amount"
          type="number"
          size="small"
          fullWidth
          value={target_amount}
          onChange={(e) => settarget_amount(e.target.value)}
        />

        {/* Date picker control for target deadline date */}
        <TextField
          label="Target Date"
          type="date"
          size="small"
          fullWidth
          slotProps={{ inputLabel: { shrink: true } }}
          value={target_date}
          onChange={(e) => settarget_date(e.target.value)}
        />

        {/* Select dropdown filtered to show active (non-archived) accounts only */}
        <TextField
          select
          label="Linked Account"
          size="small"
          fullWidth
          value={account_id}
          onChange={(e) => setaccount_id(e.target.value)}
        >
          <MenuItem value="">Choose an account</MenuItem>
          {accounts
            .filter((acc) => !acc.is_archived)
            .map((acc) => (
              <MenuItem key={acc.id} value={acc.id}>
                {acc.name}
              </MenuItem>
            ))}
        </TextField>

        {/* Form action buttons */}
        <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
          {/* Cancel button: type="button" prevents triggering form submission */}
          <Button type="button" variant="outlined" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Create Goal
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}

export default GoalForm