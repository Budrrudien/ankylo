import db from './db.js'

// Sample data for the demo. Ids are assigned in order from 1, so the account_id and category_id values below refer to these lists by position
const accounts = [
  { name: 'Checking', type: 'current', current_balance: 21437.9, is_archived: false },
  { name: 'Savings', type: 'savings', current_balance: 26000, is_archived: false },
  { name: 'Cash', type: 'cash', current_balance: 440, is_archived: false },
  { name: 'Old Credit Union', type: 'savings', current_balance: 0, is_archived: true },
]
const categories = [
  { name: 'Salary', type: 'income', is_archived: false },
  { name: 'Freelance', type: 'income', is_archived: false },
  { name: 'Rent', type: 'expense', is_archived: false },
  { name: 'Groceries', type: 'expense', is_archived: false },
  { name: 'Transport', type: 'expense', is_archived: false },
  { name: 'Eating Out', type: 'expense', is_archived: false },
  { name: 'Entertainment', type: 'expense', is_archived: false },
  { name: 'Utilities', type: 'expense', is_archived: false },
  { name: 'Gym', type: 'expense', is_archived: true },
]
// Transactions run from July to October 2026
const transactions = [
  { date: '2026-07-01', amount: 18500, description: 'July salary', account_id: 1, category_id: 1 },
  { date: '2026-07-01', amount: 7500, description: 'July rent', account_id: 1, category_id: 3 },
  { date: '2026-07-05', amount: 399, description: 'Phone contract', account_id: 1, category_id: 8 },
  { date: '2026-07-06', amount: 199, description: 'Netflix subscription', account_id: 1, category_id: 7 },
  { date: '2026-07-07', amount: 1150, description: 'Electricity and water', account_id: 1, category_id: 8 },
  { date: '2026-07-08', amount: 1320.4, description: 'Monthly grocery shop', account_id: 1, category_id: 4 },
  { date: '2026-07-10', amount: 850, description: 'Fuel', account_id: 1, category_id: 5 },
  { date: '2026-07-12', amount: 450, description: 'Gym membership', account_id: 1, category_id: 9 },
  { date: '2026-07-15', amount: 640.25, description: 'Groceries top-up', account_id: 1, category_id: 4 },
  { date: '2026-07-18', amount: 320, description: 'Pizza night', account_id: 3, category_id: 6 },
  { date: '2026-07-22', amount: 780, description: 'Fuel', account_id: 1, category_id: 5 },
  { date: '2026-07-25', amount: 915.8, description: 'Groceries', account_id: 1, category_id: 4 },
  { date: '2026-07-28', amount: 240, description: 'Coffee with friends', account_id: 3, category_id: 6 },
  { date: '2026-08-01', amount: 18500, description: 'August salary', account_id: 1, category_id: 1 },
  { date: '2026-08-01', amount: 7500, description: 'August rent', account_id: 1, category_id: 3 },
  { date: '2026-08-05', amount: 399, description: 'Phone contract', account_id: 1, category_id: 8 },
  { date: '2026-08-06', amount: 199, description: 'Netflix subscription', account_id: 1, category_id: 7 },
  { date: '2026-08-06', amount: 1210, description: 'Electricity and water', account_id: 1, category_id: 8 },
  { date: '2026-08-07', amount: 1405.1, description: 'Monthly grocery shop', account_id: 1, category_id: 4 },
  { date: '2026-08-09', amount: 820, description: 'Fuel', account_id: 1, category_id: 5 },
  { date: '2026-08-12', amount: 3200, description: 'Logo design project', account_id: 1, category_id: 2 },
  { date: '2026-08-14', amount: 560, description: 'Birthday dinner', account_id: 1, category_id: 6 },
  { date: '2026-08-16', amount: 710.6, description: 'Groceries top-up', account_id: 1, category_id: 4 },
  { date: '2026-08-19', amount: 165, description: 'Uber to client meeting', account_id: 3, category_id: 5 },
  { date: '2026-08-21', amount: 420, description: 'Sushi', account_id: 1, category_id: 6 },
  { date: '2026-08-24', amount: 790, description: 'Fuel', account_id: 1, category_id: 5 },
  { date: '2026-08-27', amount: 880.35, description: 'Groceries', account_id: 1, category_id: 4 },
  { date: '2026-08-29', amount: 380, description: 'Burgers and drinks', account_id: 3, category_id: 6 },
  { date: '2026-08-30', amount: 260, description: 'Takeaway', account_id: 1, category_id: 6 },
  { date: '2026-09-01', amount: 18500, description: 'September salary', account_id: 1, category_id: 1 },
  { date: '2026-09-01', amount: 7500, description: 'September rent', account_id: 1, category_id: 3 },
  { date: '2026-09-05', amount: 399, description: 'Phone contract', account_id: 1, category_id: 8 },
  { date: '2026-09-06', amount: 199, description: 'Netflix subscription', account_id: 1, category_id: 7 },
  { date: '2026-09-07', amount: 1180, description: 'Electricity and water', account_id: 1, category_id: 8 },
  { date: '2026-09-08', amount: 1510.9, description: 'Monthly grocery shop', account_id: 1, category_id: 4 },
  { date: '2026-09-10', amount: 860, description: 'Fuel', account_id: 1, category_id: 5 },
  { date: '2026-09-13', amount: 310, description: 'Brunch', account_id: 3, category_id: 6 },
  { date: '2026-09-15', amount: 905.45, description: 'Groceries top-up', account_id: 1, category_id: 4 },
  { date: '2026-09-19', amount: 220, description: 'Cinema tickets', account_id: 3, category_id: 7 },
  { date: '2026-09-22', amount: 810, description: 'Fuel', account_id: 1, category_id: 5 },
  { date: '2026-09-26', amount: 1180.3, description: 'Groceries', account_id: 1, category_id: 4 },
  { date: '2026-09-28', amount: 280, description: 'Pizza night', account_id: 1, category_id: 6 },
  { date: '2026-10-01', amount: 18500, description: 'October salary', account_id: 1, category_id: 1 },
  { date: '2026-10-01', amount: 7500, description: 'October rent', account_id: 1, category_id: 3 },
  { date: '2026-10-05', amount: 399, description: 'Phone contract', account_id: 1, category_id: 8 },
  { date: '2026-10-06', amount: 199, description: 'Netflix subscription', account_id: 1, category_id: 7 },
  { date: '2026-10-07', amount: 1240, description: 'Electricity and water', account_id: 1, category_id: 8 },
  { date: '2026-10-08', amount: 1460.75, description: 'Monthly grocery shop', account_id: 1, category_id: 4 },
  { date: '2026-10-09', amount: 840, description: 'Fuel', account_id: 1, category_id: 5 },
  { date: '2026-10-11', amount: 2500, description: 'Website build for a client', account_id: 1, category_id: 2 },
  { date: '2026-10-13', amount: 350, description: 'Concert tickets', account_id: 1, category_id: 7 },
  { date: '2026-10-14', amount: 290, description: 'Lunch out', account_id: 3, category_id: 6 },
  { date: '2026-10-16', amount: 690.2, description: 'Groceries top-up', account_id: 1, category_id: 4 },
  { date: '2026-10-18', amount: 180, description: 'Bowling', account_id: 3, category_id: 7 },
  { date: '2026-10-20', amount: 155, description: 'Uber to client meeting', account_id: 3, category_id: 5 },
]
// Category budgets per month. Some are over their limit on purpose, so the Budgets page shows every state
const budgets = [
  { category_id: 4, period_month: 7, period_year: 2026, amount_limit: 3500 },
  { category_id: 5, period_month: 7, period_year: 2026, amount_limit: 2000 },
  { category_id: 4, period_month: 8, period_year: 2026, amount_limit: 3800 },
  { category_id: 5, period_month: 8, period_year: 2026, amount_limit: 2000 },
  { category_id: 6, period_month: 8, period_year: 2026, amount_limit: 1200 },
  { category_id: 7, period_month: 8, period_year: 2026, amount_limit: 500 },
  { category_id: 8, period_month: 8, period_year: 2026, amount_limit: 1700 },
  { category_id: 4, period_month: 9, period_year: 2026, amount_limit: 3800 },
  { category_id: 5, period_month: 9, period_year: 2026, amount_limit: 2000 },
  { category_id: 6, period_month: 9, period_year: 2026, amount_limit: 1200 },
  { category_id: 7, period_month: 9, period_year: 2026, amount_limit: 500 },
  { category_id: 8, period_month: 9, period_year: 2026, amount_limit: 1700 },
  { category_id: 4, period_month: 10, period_year: 2026, amount_limit: 3800 },
  { category_id: 5, period_month: 10, period_year: 2026, amount_limit: 2000 },
  { category_id: 6, period_month: 10, period_year: 2026, amount_limit: 1200 },
  { category_id: 7, period_month: 10, period_year: 2026, amount_limit: 500 },
  { category_id: 8, period_month: 10, period_year: 2026, amount_limit: 1700 },
]
// Overall monthly limit, August to October only (July has none)
const monthlyBudgets = [
  { period_month: 8, period_year: 2026, amount_limit: 16000 },
  { period_month: 9, period_year: 2026, amount_limit: 16000 },
  { period_month: 10, period_year: 2026, amount_limit: 16000 },
]
// Three goals: one complete, one on track and one behind
const goals = [
  { account_id: 2, name: 'Emergency fund', target_amount: 40000, target_date: '2027-06-30' },
  { account_id: 2, name: 'New laptop', target_amount: 15000, target_date: '2026-12-31' },
  { account_id: 3, name: 'Weekend away', target_amount: 3000, target_date: '2026-09-30' },
]
// Tags and which transactions they are attached to
const tags = [
  { name: 'Essential', color: '#2e7d32' },
  { name: 'Recurring', color: '#1565c0' },
  { name: 'Treat', color: '#f9a825' },
  { name: 'Work', color: '#6a1b9a' },
]
const transactionTags = [
  { transaction_id: 1, tag_id: 2 },
  { transaction_id: 2, tag_id: 1 },
  { transaction_id: 2, tag_id: 2 },
  { transaction_id: 3, tag_id: 2 },
  { transaction_id: 4, tag_id: 2 },
  { transaction_id: 5, tag_id: 1 },
  { transaction_id: 6, tag_id: 1 },
  { transaction_id: 8, tag_id: 2 },
  { transaction_id: 9, tag_id: 1 },
  { transaction_id: 10, tag_id: 3 },
  { transaction_id: 12, tag_id: 1 },
  { transaction_id: 13, tag_id: 3 },
  { transaction_id: 14, tag_id: 2 },
  { transaction_id: 15, tag_id: 1 },
  { transaction_id: 15, tag_id: 2 },
  { transaction_id: 16, tag_id: 2 },
  { transaction_id: 17, tag_id: 2 },
  { transaction_id: 18, tag_id: 1 },
  { transaction_id: 19, tag_id: 1 },
  { transaction_id: 21, tag_id: 4 },
  { transaction_id: 22, tag_id: 3 },
  { transaction_id: 23, tag_id: 1 },
  { transaction_id: 24, tag_id: 4 },
  { transaction_id: 25, tag_id: 3 },
  { transaction_id: 27, tag_id: 1 },
  { transaction_id: 28, tag_id: 3 },
  { transaction_id: 29, tag_id: 3 },
  { transaction_id: 30, tag_id: 2 },
  { transaction_id: 31, tag_id: 1 },
  { transaction_id: 31, tag_id: 2 },
  { transaction_id: 32, tag_id: 2 },
  { transaction_id: 33, tag_id: 2 },
  { transaction_id: 34, tag_id: 1 },
  { transaction_id: 35, tag_id: 1 },
  { transaction_id: 37, tag_id: 3 },
  { transaction_id: 38, tag_id: 1 },
  { transaction_id: 39, tag_id: 3 },
  { transaction_id: 41, tag_id: 1 },
  { transaction_id: 42, tag_id: 3 },
  { transaction_id: 43, tag_id: 2 },
  { transaction_id: 44, tag_id: 1 },
  { transaction_id: 44, tag_id: 2 },
  { transaction_id: 45, tag_id: 2 },
  { transaction_id: 46, tag_id: 2 },
  { transaction_id: 47, tag_id: 1 },
  { transaction_id: 48, tag_id: 1 },
  { transaction_id: 50, tag_id: 4 },
  { transaction_id: 51, tag_id: 3 },
  { transaction_id: 52, tag_id: 3 },
  { transaction_id: 53, tag_id: 1 },
  { transaction_id: 54, tag_id: 3 },
  { transaction_id: 55, tag_id: 4 },
]
// Transfers between accounts: monthly savings and a cash withdrawal
const transfers = [
  { date: '2026-07-02', amount: 2000, description: 'Monthly savings', source_account_id: 1, destination_account_id: 2 },
  { date: '2026-07-03', amount: 600, description: 'Cash withdrawal', source_account_id: 1, destination_account_id: 3 },
  { date: '2026-08-02', amount: 2000, description: 'Monthly savings', source_account_id: 1, destination_account_id: 2 },
  { date: '2026-08-03', amount: 600, description: 'Cash withdrawal', source_account_id: 1, destination_account_id: 3 },
  { date: '2026-09-02', amount: 2000, description: 'Monthly savings', source_account_id: 1, destination_account_id: 2 },
  { date: '2026-09-03', amount: 600, description: 'Cash withdrawal', source_account_id: 1, destination_account_id: 3 },
  { date: '2026-10-02', amount: 2000, description: 'Monthly savings', source_account_id: 1, destination_account_id: 2 },
  { date: '2026-10-03', amount: 600, description: 'Cash withdrawal', source_account_id: 1, destination_account_id: 3 },
]

// Empty all tables and reset ids to 1
await db.exec(`
  TRUNCATE accounts, categories, transactions, budgets, monthly_budgets, goals, tags, transaction_tags, transfers
  RESTART IDENTITY CASCADE
`)

// Insert accounts and categories first, because transactions, budgets and goals refer to them by id
for (const a of accounts) {
  await db.query(
    'INSERT INTO accounts (name, type, current_balance, is_archived) VALUES ($1, $2, $3, $4)',
    [a.name, a.type, a.current_balance, a.is_archived]
  )
}
for (const c of categories) {
  await db.query('INSERT INTO categories (name, type, is_archived) VALUES ($1, $2, $3)', [c.name, c.type, c.is_archived])
}
// Balances are set directly in the accounts above; inserting these rows does not change them
for (const t of transactions) {
  await db.query(
    'INSERT INTO transactions (date, amount, description, account_id, category_id) VALUES ($1, $2, $3, $4, $5)',
    [t.date, t.amount, t.description, t.account_id, t.category_id]
  )
}
for (const b of budgets) {
  await db.query(
    'INSERT INTO budgets (category_id, period_month, period_year, amount_limit) VALUES ($1, $2, $3, $4)',
    [b.category_id, b.period_month, b.period_year, b.amount_limit]
  )
}
for (const mb of monthlyBudgets) {
  await db.query(
    'INSERT INTO monthly_budgets (period_month, period_year, amount_limit) VALUES ($1, $2, $3)',
    [mb.period_month, mb.period_year, mb.amount_limit]
  )
}
for (const g of goals) {
  await db.query(
    'INSERT INTO goals (account_id, name, target_amount, target_date) VALUES ($1, $2, $3, $4)',
    [g.account_id, g.name, g.target_amount, g.target_date]
  )
}
for (const t of tags) {
  await db.query('INSERT INTO tags (name, color) VALUES ($1, $2)', [t.name, t.color])
}
for (const tt of transactionTags) {
  await db.query(
    'INSERT INTO transaction_tags (transaction_id, tag_id) VALUES ($1, $2)',
    [tt.transaction_id, tt.tag_id]
  )
}
for (const t of transfers) {
  await db.query(
    'INSERT INTO transfers (date, amount, description, source_account_id, destination_account_id) VALUES ($1, $2, $3, $4, $5)',
    [t.date, t.amount, t.description, t.source_account_id, t.destination_account_id]
  )
}

console.log('Database seeded')
await db.close()
