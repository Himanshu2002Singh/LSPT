// Reducing-balance loan: equal monthly instalments, interest only on what is still owed.
export function schedule(amount, yearlyRate, months) {
  const r = yearlyRate / 1200
  const emi = (amount * r) / (1 - (1 + r) ** -months)
  const owed = [amount] // owed[k] is what remains after k payments
  for (let k = 1; k <= months; k++) owed.push(Math.max(0, owed[k - 1] * (1 + r) - emi))
  return { emi, owed, interest: emi * months - amount }
}

export const rupees = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
