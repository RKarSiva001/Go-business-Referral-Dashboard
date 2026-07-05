const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) return ''
  return currencyFormatter.format(amount)
}