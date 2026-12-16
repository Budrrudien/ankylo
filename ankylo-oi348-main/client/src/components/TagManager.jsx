import { useState } from 'react'
import tagService from '../services/tags'
import {
  Stack, Typography, Paper, Button, Card,
  Dialog, DialogTitle, DialogContent, DialogActions, TextField,
  IconButton, Menu, MenuItem
} from '@mui/material'
import MoreVertIcon from '@mui/icons-material/MoreVert'
import DeleteIcon from '@mui/icons-material/Delete'
import ConfirmDialog from './ConfirmDialog'

// tags and setTags come from the page, so the page's tag picker stays in sync
const TagManager = ({ tags, setTags }) => {
  // State for the create tag dialog
  const [openTagDialog, setOpenTagDialog] = useState(false)
  const [newTagName, setNewTagName] = useState('')
  const [newTagColor, setNewTagColor] = useState('#1976d2')

  // State for the tag's menu and the tag waiting for delete confirmation
  const [menuAnchorEl, setMenuAnchorEl] = useState(null)
  const [activeTag, setActiveTag] = useState(null)
  const [tagToDelete, setTagToDelete] = useState(null)

  // Saves the new tag through the API, then adds the saved tag (with its id) to the page's tag list
  const handleCreateTag = () => {
    // A tag has to have a name so do nothing if not
    if (!newTagName.trim()) return

    tagService
      .create({ name: newTagName, color: newTagColor })
      .then(savedTag => {
        setTags(tags.concat(savedTag))
        setNewTagName('')
        setOpenTagDialog(false)
      })
      .catch(error => console.error('Failed to create tag:', error))
  }

  // Deletes the tag through the API, then removes it from the page's tag list
  const handleDeleteTag = (id) => {
    tagService
      .remove(id)
      .then(() => {
        setTags(tags.filter(t => t.id !== id))
      })
      .catch(error => console.error('Failed to delete tag:', error))
  }

  // Opens the menu on the clicked tag and remembers which tag it is for
  const handleOpenMenu = (event, tag) => {
    event.stopPropagation()
    setMenuAnchorEl(event.currentTarget)
    setActiveTag(tag)
  }

  const handleCloseMenu = () => {
    setMenuAnchorEl(null)
    setActiveTag(null)
  }

  // Closes the menu and asks the user to confirm before deleting
  const handleConfirmDelete = () => {
    setTagToDelete(activeTag)
    handleCloseMenu()
  }

  return (
    <>
      <Paper sx={{ p: 1.5, borderRadius: 3, boxShadow: '0px 2px 12px rgba(0,0,0,0.04)', border: '1px solid #f0f0f0' }}>
        <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
          Tags
        </Typography>

        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
          {tags.map((tag) => (
            <Card
              key={tag.id}
              variant="outlined"
              sx={{
                minWidth: 70,
                height: 30,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                pl: 1.25,
                pr: 0.25,
                borderRadius: 2,
                bgcolor: tag.color ? `${tag.color}15` : '#e8f5e9',
                borderColor: tag.color ? `${tag.color}40` : '#c8e6c9',
                boxShadow: 'none'
              }}
            >
              <Typography
                variant="body2"
                sx={{ fontWeight: 'bold', fontSize: '0.8rem', color: tag.color || '#2e7d32' }}
              >
                #{tag.name}
              </Typography>

              <IconButton
                size="small"
                onClick={(e) => handleOpenMenu(e, tag)}
                sx={{ color: tag.color || '#2e7d32', opacity: 0.7, '&:hover': { opacity: 1 } }}
              >
                <MoreVertIcon sx={{ fontSize: 16 }} />
              </IconButton>
            </Card>
          ))}

          <Card
            variant="outlined"
            onClick={() => setOpenTagDialog(true)}
            sx={{
              minWidth: 80,
              height: 30,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              px: 1.25,
              borderRadius: 2,
              bgcolor: '#f5f5f5',
              borderColor: '#e0e0e0',
              boxShadow: 'none',
              '&:hover': { bgcolor: '#eeeeee' }
            }}
          >
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 'bold', fontSize: '0.8rem' }}>
              + New Tag
            </Typography>
          </Card>
        </Stack>
      </Paper>

      <Menu
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        onClose={handleCloseMenu}
        slotProps={{
          paper: {
            elevation: 2,
            sx: { borderRadius: 2, minWidth: 140 }
          }
        }}
      >
        <MenuItem onClick={handleConfirmDelete} sx={{ color: 'error.main', fontSize: '0.875rem' }}>
          <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
          Delete Tag
        </MenuItem>
      </Menu>

      {/* Only deletes once the user confirms. The database removes the tag from its transactions automatically */}
      <ConfirmDialog
        open={Boolean(tagToDelete)}
        title="Delete tag?"
        message={`#${tagToDelete?.name} will be removed from all transactions.`}
        onConfirm={() => {
          handleDeleteTag(tagToDelete.id)
          setTagToDelete(null)
        }}
        onCancel={() => setTagToDelete(null)}
      />

      <Dialog open={openTagDialog} onClose={() => setOpenTagDialog(false)} fullWidth maxWidth="xs">
        <DialogTitle sx={{ fontWeight: 'bold' }}>Create New Tag</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1 }}>
            <TextField
              label="Tag Name"
              placeholder="e.g. groceries"
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              fullWidth
              autoFocus
            />
            <TextField
              label="Tag Color"
              type="color"
              value={newTagColor}
              onChange={(e) => setNewTagColor(e.target.value)}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpenTagDialog(false)} color="inherit">
            Cancel
          </Button>
          <Button onClick={handleCreateTag} variant="contained" sx={{ bgcolor: '#000' }}>
            Save Tag
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default TagManager