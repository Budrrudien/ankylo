import { useState, useEffect } from 'react'
import categoryService from '../services/categories'
import ButtonAppBar from '../components/ButtonAppBar'
import ConfirmDialog from '../components/ConfirmDialog'
import {
  Box, Container, Paper, Button, IconButton, TextField, MenuItem, Typography,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material'
import EditIcon from '@mui/icons-material/Edit'
import ArchiveIcon from '@mui/icons-material/Archive'

export default function Categories() {
  const [categories, setCategories] = useState([])
  const [categoryToArchive, setCategoryToArchive] = useState(null)

  // Dialog state: editing is null when adding a new category
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [name, setName] = useState('')
  const [type, setType] = useState('expense')
  // Error from the API, shown in the dialog (e.g. a duplicate name)
  const [error, setError] = useState('')

  // Fetch all categories on first render
  useEffect(() => {
    categoryService
      .getAll()
      .then(initialCategories => setCategories(initialCategories))
      .catch(err => console.error('Failed to load categories:', err))
  }, [])

  // Open the dialog empty, to add a category
  const handleOpenAdd = () => {
    setEditing(null)
    setName('')
    setType('expense')
    setError('')
    setDialogOpen(true)
  }

  // Open the dialog filled in, to rename a category
  const handleOpenEdit = (category) => {
    setEditing(category)
    setName(category.name)
    setType(category.type)
    setError('')
    setDialogOpen(true)
  }

  // Create a new category, or rename the one being edited
  const handleSave = () => {
    if (!name.trim()) return

    if (editing) {
      // Update the category name without changing its type or archived state
      categoryService
        .update(editing.id, { name, is_archived: editing.is_archived })
        .then(updated => {
          setCategories(categories.map(c => (c.id === updated.id ? updated : c)))
          setDialogOpen(false)
        })
        .catch(err => setError(err.response?.data?.error || 'Could not save category'))
    } else {
      categoryService
        .create({ name, type })
        .then(saved => {
          setCategories(categories.concat(saved))
          setDialogOpen(false)
        })
        .catch(err => setError(err.response?.data?.error || 'Could not save category'))
    }
  }

  // Archive (never delete): transactions and budgets still reference it
  const handleArchive = (category) => {
    categoryService
      .archive(category.id, category)
      .then(updated => {
        setCategories(categories.map(c => (c.id === updated.id ? updated : c)))
      })
      .catch(err => console.error('Failed to archive category:', err))
  }

  // Hide archived categories so they don't show up in dropdowns, but keep their past data intact
  const activeCategories = categories.filter(c => !c.is_archived)

  return (
    <Box sx={{ bgcolor: '#F5F7FA', minHeight: '100vh', pb: 5 }}>
      <ButtonAppBar
        title="Categories"
        buttonText="Add category"
        onButtonClick={handleOpenAdd}
      />

      <Container maxWidth="lg" sx={{ py: 3 }}>
        <TableContainer component={Paper} sx={{ borderRadius: 2, overflow: 'hidden' }}>
          <Table>
            <TableHead sx={{ bgcolor: '#f8f9fa' }}>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold' }}>Category Name</TableCell>
                <TableCell sx={{ fontWeight: 'bold' }}>Type</TableCell>
                <TableCell align="right" sx={{ fontWeight: 'bold' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {activeCategories.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={3} align="center" sx={{ py: 3, color: 'text.secondary' }}>
                    No active categories found.
                  </TableCell>
                </TableRow>
              ) : (
                activeCategories.map(category => (
                  <TableRow key={category.id} hover>
                    <TableCell>{category.name}</TableCell>
                    <TableCell sx={{ textTransform: 'capitalize' }}>{category.type}</TableCell>
                    <TableCell align="right">
                      <IconButton size="small" onClick={() => handleOpenEdit(category)}>
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="small" onClick={() => setCategoryToArchive(category)}>
                        <ArchiveIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} fullWidth maxWidth="xs">
          <DialogTitle sx={{ fontWeight: 'bold' }}>
            {editing ? 'Rename category' : 'Add category'}
          </DialogTitle>
          <DialogContent>
            <Box sx={{ display: 'grid', gap: 2.5, mt: 1 }}>
              {error && <Typography color="error">{error}</Typography>}
              <TextField
                label="Category name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                fullWidth
                autoFocus
              />
              {/* Disable category type when editing so past transaction signs don't get flipped */}
              <TextField
                select
                label="Type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                disabled={Boolean(editing)}
                fullWidth
              >
                <MenuItem value="expense">Expense</MenuItem>
                <MenuItem value="income">Income</MenuItem>
              </TextField>
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button onClick={() => setDialogOpen(false)} color="inherit">
              Cancel
            </Button>
            <Button onClick={handleSave} variant="contained" sx={{ bgcolor: '#000' }}>
              Save
            </Button>
          </DialogActions>
        </Dialog>

        <ConfirmDialog
          open={Boolean(categoryToArchive)}
          title="Archive category?"
          message={`"${categoryToArchive?.name}" will be hidden. Its past transactions and budgets are kept.`}
          confirmText="Archive"
          onConfirm={() => {
            handleArchive(categoryToArchive)
            setCategoryToArchive(null)
          }}
          onCancel={() => setCategoryToArchive(null)}
        />
      </Container>
    </Box>
  )
}
