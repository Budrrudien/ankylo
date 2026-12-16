import { useState, useEffect } from 'react'
import {
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
} from '@mui/material'
import ButtonAppBar from '../components/ButtonAppBar'
import GoalList from '../components/GoalList'
import GoalForm from '../components/GoalForm'
import goalService from '../services/goals'
import accountService from '../services/accounts'

const Goals = () => {
  const [goals, setGoals] = useState([])
  const [accounts, setAccounts] = useState([])
  const [showForm, setShowForm] = useState(false)

  // Fetch goals and accounts on mount
  useEffect(() => {
    goalService
      .getAll()
      .then((fetchedGoals) => setGoals(fetchedGoals))
      .catch((err) => console.error('Error fetching goals:', err))

    accountService
      .getAll()
      .then((fetchedAccounts) => setAccounts(fetchedAccounts))
      .catch((err) => console.error('Error fetching accounts:', err))
  }, [])

  // Create new goal
  const addGoal = (goalData) => {
    goalService
      .create(goalData)
      .then((returnedGoal) => {
        setGoals((prevGoals) => prevGoals.concat(returnedGoal))
        setShowForm(false) // Closes modal upon creation
      })
      .catch((err) => console.error('Error creating goal:', err))
  }

  // Delete goal
  const deleteGoal = (id) => {
    goalService
      .remove(id)
      .then(() => {
        setGoals((prevGoals) => prevGoals.filter((g) => g.id !== id))
      })
      .catch((err) => console.error('Error deleting goal:', err))
  }

  // Update goal
  const updateGoal = (id, changes) => {
    goalService
      .update(id, { ...goals.find((g) => g.id === id), ...changes })
      .then((returnedGoal) => {
        setGoals((prevGoals) =>
          prevGoals.map((g) => (g.id === id ? returnedGoal : g))
        )
      })
      .catch((err) => console.error('Error updating goal:', err))
  }

  return (
    <div className="page-container">
      <ButtonAppBar
        title="Goals"
        buttonText="Add Goal"
        onButtonClick={() => setShowForm(true)}
      />

      <Box sx={{ p: 3 }}>
        {/* Modal Dialog for Goal Creation */}
        <Dialog
          open={showForm}
          onClose={() => setShowForm(false)}
          fullWidth
          maxWidth="xs"
        >
          <DialogTitle>Create New Goal</DialogTitle>
          <DialogContent>
            <GoalForm
              addGoal={addGoal}
              accounts={accounts}
              onCancel={() => setShowForm(false)}
            />
          </DialogContent>
        </Dialog>

        <GoalList
          goals={goals}
          accounts={accounts}
          deleteGoal={deleteGoal}
          updateGoal={updateGoal}
        />
      </Box>
    </div>
  )
}

export default Goals