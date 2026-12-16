import { useState, useEffect } from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
} from '@mui/material'
import ButtonAppBar from '../components/ButtonAppBar'
import AccountList from '../components/AccountList'
import AccountForm from '../components/AccountForm'
import TransferForm from '../components/TransferForm'
import TransferHistory from '../components/TransferHistory'
import accountService from '../services/accounts'
import transferService from '../services/transfers'
import formatAmount from '../utils/formatAmount'

const Accounts = () => {
  const [accounts, setAccounts] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [transfers, setTransfers] = useState([])
  const [showTransferForm, setShowTransferForm] = useState(false)

  // Fetch all accounts from backend on mount
  useEffect(() => {
    accountService
      .getAll()
      .then((fetchedAccounts) => {
        setAccounts(fetchedAccounts)
      })
      .catch((error) => {
        console.error('Error fetching accounts:', error)
      })
  }, [])

  useEffect(() => {
    transferService
      .getAll()
      .then(initialTransfers => setTransfers(initialTransfers))
  }, [])

  const handleTransferAdded = (newTransfer) => {
    transferService
      .create(newTransfer)
      .then(savedTransfer => {
        setTransfers([savedTransfer, ...transfers])
        setShowTransferForm(false)
        accountService.getAll().then(updatedAccounts => setAccounts(updatedAccounts))
      })
  }



  // Calculate dynamic Total Net Worth across active accounts only
  const totalNetWorth = accounts
    .filter((acc) => !acc.is_archived)
    .reduce((sum, acc) => sum + Number(acc.current_balance || 0), 0)

  // Add account callback
  const addAccount = (accountData) => {
    accountService
      .create(accountData)
      .then((returnedAccount) => {
        setAccounts((prevAccounts) => prevAccounts.concat(returnedAccount))
        setShowForm(false) // Automatically closes the modal on success
      })
      .catch((error) => {
        console.error('Error adding account:', error)
      })
  }

  // Soft-archive callback
  const archiveAccount = (id) => {
    accountService
      .update(id, { ...accounts.find((acc) => acc.id === id), is_archived: true })
      .then((returnedAccount) => {
        setAccounts((prevAccounts) =>
          prevAccounts.map((acc) => (acc.id === id ? returnedAccount : acc))
        )
      })
      .catch((error) => {
        console.error('Error archiving account:', error)
      })
  }

  // Update account callback
  const updateAccount = (id, changes) => {
    accountService
      .update(id, { ...accounts.find((acc) => acc.id === id), ...changes })
      .then((returnedAccount) => {
        setAccounts((prevAccounts) =>
          prevAccounts.map((acc) => (acc.id === id ? returnedAccount : acc))
        )
      })
      .catch((error) => {
        console.error('Error updating account:', error)
      })
  }

  return (
    <div className="page-container">
      <ButtonAppBar
        title="Accounts"
        buttonText="Add Account"
        onButtonClick={() => setShowForm(true)}
      />

      <Box sx={{ p: 3 }}>
        {/* Modal Dialog for Account Creation */}
        <Dialog
          open={showForm}
          onClose={() => setShowForm(false)}
          fullWidth
          maxWidth="xs"
        >
          <DialogTitle>Add Account</DialogTitle>
          <DialogContent>
            <AccountForm
              addAccount={addAccount}
              onCancel={() => setShowForm(false)}
            />
          </DialogContent>
        </Dialog>

        <Dialog
          open={showTransferForm}
          onClose={() => setShowTransferForm(false)}
          fullWidth
          maxWidth="sm"
        >
          <DialogTitle>Transfer funds</DialogTitle>
          <DialogContent>
            <TransferForm
              accounts={accounts}
              onSubmit={handleTransferAdded}
              onCancel={() => setShowTransferForm(false)}
            />
          </DialogContent>
        </Dialog>

        {/* Dynamic Summary Cards */}
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 3 }}>
          <Card
            sx={{
              borderRadius: 3,
              boxShadow: 1,
              minWidth: 240,
              bgcolor: '#111827',
              color: '#ffffff',
            }}
          >
            <CardContent>
              <Typography variant="body2" sx={{ color: '#9ca3af' }}>
                Total Net Worth
              </Typography>
              <Typography variant="h4" sx={{ fontWeight: 700, my: 0.5 }}>
                {formatAmount(totalNetWorth)}
              </Typography>
              <Typography variant="caption" sx={{ color: '#9ca3af' }}>
                Across all active accounts
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 3, boxShadow: 1, minWidth: 220 }}>
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                Transfer Funds
              </Typography>
              <Button
                variant="contained"
                fullWidth
                sx={{ mt: 1 }}
                onClick={() => setShowTransferForm(true)}
              >
                Move Money
              </Button>
            </CardContent>
          </Card>
        </Box>

        <AccountList
          accounts={accounts}
          archiveAccount={archiveAccount}
          updateAccount={updateAccount}
        />

        <TransferHistory transfers={transfers} accounts={accounts} />
      </Box>
    </div>
  )
}

export default Accounts