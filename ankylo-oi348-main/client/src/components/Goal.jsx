import { useState } from 'react'
import { Card, CardContent, Typography, LinearProgress, Box, Button, TextField } from '@mui/material'
import formatAmount from '../utils/formatAmount'
import ConfirmDialog from './ConfirmDialog'

const Goal = ({ goal, account, deleteGoal, updateGoal }) => {
  // Controls edit mode toggle
  const [isEditing, setIsEditing] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  // Input states for editing target amount and date
  const [editAmount, setEditAmount] = useState(goal.target_amount)
  const [editDate, setEditDate] = useState(goal.target_date)

  // Get live balance from the linked account or default to 0 if account missing
  const balance = account?.current_balance ?? 0
  const target = goal.target_amount

  // Calculate percentage toward target and clamp between 0% and 100%
  const rawPercent = target > 0 ? Math.round((balance / target) * 100) : 0
  const percent = Math.min(Math.max(0, rawPercent), 100)

  // Check if target date has passed
  const isPastDeadline = new Date(goal.target_date) < new Date()

  // Determine current progress status based on balance and deadline
  let status = 'On-track'
  if (balance >= target) {
    status = 'Complete'
  } else if (isPastDeadline) {
    status = 'Behind'
  }

  // Handle saving goal target amount and date edits
  const handleSave = (event) => {
    event.preventDefault()

    const parsedAmount = Number(editAmount)

    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      alert('Please enter a target amount greater than 0')
      return
    }

    if (!editDate) {
      alert('Please select a valid target date')
      return
    }

    // Save changes up to parent component
    updateGoal(goal.id, {
      target_amount: parsedAmount,
      target_date: editDate,
    })

    setIsEditing(false)
  }

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 1 }}>
      <CardContent>
        {/* Goal name large */}
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          {goal.name}
        </Typography>

        {/* Target details in smaller text */}
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          Target: {formatAmount(goal.target_amount)} by {goal.target_date} (Linked: {account?.name || 'None'})
        </Typography>

        {/* Progress bar and statistics */}
        <Box sx={{ my: 1.5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {percent}% complete
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Status: {status}
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={percent}
            color={status === 'Complete' ? 'success' : status === 'Behind' ? 'error' : 'primary'}
            sx={{ height: 8, borderRadius: 4 }}
          />
        </Box>

        {/* Action buttons */}
        <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
          <Button
            variant="outlined"
            size="small"
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? 'Cancel' : 'Edit'}
          </Button>

          <Button
            variant="outlined"
            size="small"
            color="error"
            onClick={() => setConfirmOpen(true)}
          >
            Delete
          </Button>
        </Box>

        {/* Inline goal edit form built with Material UI controls */}
        {isEditing && (
          <Box
            component="form"
            onSubmit={handleSave}
            sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}
          >
            <TextField
              label="Target Amount (R)"
              type="number"
              size="small"
              slotProps={{ htmlInput: { step: '0.01' } }}
              value={editAmount}
              onChange={(event) => setEditAmount(event.target.value)}
            />

            <TextField
              label="Target Date"
              type="date"
              size="small"
              slotProps={{ inputLabel: { shrink: true } }}
              value={editDate}
              onChange={(event) => setEditDate(event.target.value)}
            />

            <Button type="submit" variant="contained" size="small">
              Save
            </Button>
          </Box>
        )}
      </CardContent>
      <ConfirmDialog
        open={confirmOpen}
        title="Delete goal?"
        message={`${goal.name} will be permanently deleted.`}
        onConfirm={() => {
          deleteGoal(goal.id)
          setConfirmOpen(false)
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </Card>
  )
}

export default Goal