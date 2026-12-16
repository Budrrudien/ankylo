// South African rand (same format as the Dashboard and Transactions pages)
const formatAmount = (amount) =>
  new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(amount)

export default formatAmount
