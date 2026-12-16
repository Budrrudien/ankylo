import { useState } from 'react'
import { Box } from '@mui/material'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Accounts from './pages/Accounts'
import Transactions from './pages/Transactions'
import Budgets from './pages/Budgets'
import Goals from './pages/Goals'
import Categories from './pages/Categories'

// Every page which is keyed by the name the sidebar uses to navigate to it
const pages = { Dashboard, Accounts, Transactions, Budgets, Goals, Categories }

const App = () => {
  // The app has no router: the current page name is kept in state and the matching page is shown
  const [page, setPage] = useState('Dashboard')
  const CurrentPage = pages[page]

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar currentPage={page} onNavigate={setPage} />
      <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
        {/* Pass onNavigate down so child pages can trigger navigation */}
        <CurrentPage onNavigate={setPage} />
      </Box>
    </Box>
  )
}

export default App