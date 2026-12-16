import {
  Typography, Paper,
  TableContainer, Table, TableHead, TableBody, TableRow, TableCell
} from '@mui/material'

// Formats an amount as South African rand
const money = (amount) =>
  new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(amount)

// Read-only table of past transfers. There are no edit or delete buttons, because a mistake is fixed with a reverse transfer
const TransferHistory = ({ transfers, accounts }) => {
  // Transfers store account ids, so look up the account name to show
  const accountName = (id) => accounts.find(account => account.id === id)?.name

  return (
    <Paper sx={{ overflow: 'hidden', mt: 3 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, p: 3 }}>Transfer History</Typography>
      <TableContainer>
        <Table>
          <TableHead sx={{ bgcolor: '#f5f5f5' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 700 }}>Date</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Description</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>From</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>To</TableCell>
              <TableCell align="right" sx={{ fontWeight: 700 }}>Amount</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {transfers.map(transfer => (
              <TableRow key={transfer.id}>
                <TableCell>{transfer.date}</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>{transfer.description}</TableCell>
                <TableCell>{accountName(transfer.source_account_id)}</TableCell>
                <TableCell>{accountName(transfer.destination_account_id)}</TableCell>
                <TableCell align="right" sx={{ fontWeight: 600 }}>{money(transfer.amount)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  )
}

export default TransferHistory
