import { Box, Typography } from '@mui/material'
import Account from './Account'

const AccountList = ({ accounts, archiveAccount, updateAccount }) => {
  // Filter out archived accounts so only active ones appear in this list
  const activeAccounts = accounts.filter((account) => !account.is_archived)

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        Active Accounts
      </Typography>

      {activeAccounts.length === 0 ? (
        <Typography color="text.secondary">
          No accounts yet. Add your first account above to get started.
        </Typography>
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 2,
          }}
        >
          {activeAccounts.map((account) => (
            <Account
              key={account.id}
              account={account}
              archiveAccount={archiveAccount}
              updateAccount={updateAccount}
            />
          ))}
        </Box>
      )}
    </Box>
  )
}

export default AccountList