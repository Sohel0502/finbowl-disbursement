
const inr = new Intl.NumberFormat('en-IN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export const formatAmount = (n) => n.toFixed(2)

export const formatRupee = (n) => (n == null ? '--' : `₹${inr.format(n)}`)

export const formatPercent = (n) => `${n.toFixed(4)}%`
