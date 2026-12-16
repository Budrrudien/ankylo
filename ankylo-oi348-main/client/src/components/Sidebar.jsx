import Drawer from '@mui/material/Drawer'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'

import DashboardIcon from '@mui/icons-material/Dashboard'
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import SavingsIcon from '@mui/icons-material/Savings'
import PieChartIcon from '@mui/icons-material/PieChart'
import CategoryIcon from '@mui/icons-material/Category'

import AnkyloLogo from '../assets/images/Ankylo_logo.jpg'
import { Avatar } from '@mui/material'

// Navigation links configuration array
const menuItems = [
    { label: 'Dashboard', icon: <DashboardIcon /> },
    { label: 'Accounts', icon: <AccountBalanceIcon /> },
    { label: 'Transactions', icon: <ReceiptLongIcon /> },
    { label: 'Budgets', icon: <PieChartIcon /> },
    { label: 'Categories', icon: <CategoryIcon /> },
    { label: 'Goals', icon: <SavingsIcon /> },
]

export default function Sidebar({ currentPage, onNavigate }) {
    return (
        <Drawer
            variant="permanent"
            sx={{
                width: 220,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: 220,
                    boxSizing: 'border-box',
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    height: '100vh',
                    overflowY: 'auto',
                    borderRight: '1px solid #e5e7eb',
                    bgcolor: 'white',
                    p: 2,
                },
            }}
        >
            {/* App logo and title branding */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 1, py: 2, mb: 2 }}>
                <Avatar
                    src={AnkyloLogo}
                    alt="Ankylo Logo"
                    sx={{ width: 40, height: 40 }}
                />
                <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Ankylo
                </Typography>
            </Box>

            {/* Navigation item list */}
            <List>
                {menuItems.map((item) => (
                    <ListItemButton
                        key={item.label}
                        selected={item.label === currentPage}
                        sx={{
                            borderRadius: 2,
                            mb: 0.5,
                            '&.Mui-selected': {
                                bgcolor: '#F0F2F5',
                                fontWeight: 600,
                            },
                        }}
                        onClick={() => onNavigate(item.label)}
                    >
                        <ListItemIcon sx={{ minWidth: 36 }}>
                            {item.icon}
                        </ListItemIcon>

                        <ListItemText primary={item.label} />
                    </ListItemButton>
                ))}
            </List>
        </Drawer>
    )
}
