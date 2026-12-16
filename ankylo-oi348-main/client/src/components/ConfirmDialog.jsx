import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from '@mui/material'

// Reusable "are you sure?" popup that replaces the browser's confirm box. The parent will decide what happens in onConfirm and onCancel
const ConfirmDialog = ({ open, title, message, confirmText = 'Delete', onConfirm, onCancel }) => (
  <Dialog open={open} onClose={onCancel} fullWidth maxWidth="xs">
    <DialogTitle sx={{ fontWeight: 'bold' }}>{title}</DialogTitle>
    <DialogContent>
      <DialogContentText>{message}</DialogContentText>
    </DialogContent>
    <DialogActions sx={{ p: 2 }}>
      <Button onClick={onCancel} color="inherit">Cancel</Button>
      <Button onClick={onConfirm} variant="contained" color="error">{confirmText}</Button>
    </DialogActions>
  </Dialog>
)

export default ConfirmDialog
