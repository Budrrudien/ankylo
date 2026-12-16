import { useState } from 'react'
import { Card, CardContent, Typography, Button, Box, TextField, MenuItem } from '@mui/material'
import formatAmount from '../utils/formatAmount'
import ConfirmDialog from './ConfirmDialog'

const Account = ({ account, archiveAccount, updateAccount }) => {
  // Track whether this account card is in edit mode
  const [isEditing, setIsEditing] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  // Store form input values while editing an account
  const [editName, setEditName] = useState(account.name)
  const [editType, setEditType] = useState(account.type)

  // Handle saving changes when the edit account form is submitted
  const handleSave = (event) => {
    event.preventDefault()

    // Don't submit if the account name is empty or just whitespace
    if (!editName.trim()) {
      alert('Please enter an account name')
      return
    }

    // Pass the updated name and type back up to the parent component
    updateAccount(account.id, {
      name: editName.trim(),
      type: editType,
    })

    // Turn off edit mode after saving
    setIsEditing(false)
  }

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 1 }}>
      <CardContent>
        {/* Display account type in small secondary text */}
        <Typography variant="body2" sx={{ color: 'text.secondary', textTransform: 'capitalize' }}>
          {account.type}
        </Typography>

        {/* Display formatted balance in bold large text */}
        <Typography variant="h5" sx={{ fontWeight: 700, my: 0.5 }}>
          {formatAmount(account.current_balance)}
        </Typography>

        {/* Display account name below the balance */}
        <Typography variant="body2" color="text.secondary">
          {account.name}
        </Typography>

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
            Archive
          </Button>
        </Box>

        {/* Inline edit form built with Material UI controls */}
        {isEditing && (
          <Box
            component="form"
            onSubmit={handleSave}
            sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}
          >
            <TextField
              label="Account Name"
              size="small"
              value={editName}
              onChange={(event) => setEditName(event.target.value)}
            />

            <TextField
              select
              label="Account Type"
              size="small"
              value={editType}
              onChange={(event) => setEditType(event.target.value)}
            >
              <MenuItem value="current">Current</MenuItem>
              <MenuItem value="savings">Savings</MenuItem>
              <MenuItem value="cash">Cash</MenuItem>
            </TextField>

            <Button type="submit" variant="contained" size="small">
              Save
            </Button>
          </Box>
        )}
      </CardContent>
      <ConfirmDialog
        open={confirmOpen}
        title="Archive account?"
        message={`${account.name} will be hidden from your accounts. Its transactions are kept.`}
        confirmText="Archive"
        onConfirm={() => {
          archiveAccount(account.id)
          setConfirmOpen(false)
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </Card>
  )
}

export default Account