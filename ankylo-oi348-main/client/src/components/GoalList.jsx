import { Box } from '@mui/material'
import Goal from './Goal'

const GoalList = ({ goals, accounts, deleteGoal, updateGoal }) => {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: 2,
        mt: 3,
      }}
    >
      {goals.map((goal) => {
        // Find the goal's linked account (String() so the ids match whether they arrive as numbers or strings)
        const account = accounts.find(
          (acc) => String(acc.id) === String(goal.account_id)
        )
        return (
          <Goal
            key={goal.id}
            goal={goal}
            account={account}
            deleteGoal={deleteGoal}
            updateGoal={updateGoal}
          />
        )
      })}
    </Box>
  )
}

export default GoalList