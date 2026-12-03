import { loans } from '../data/content.js'

// Shared by the form and the server, so both accept exactly the same thing.
export function parseLead(input) {
  const text = (key, max) => String(input?.[key] ?? '').replace(/\s+/g, ' ').trim().slice(0, max)
  const lead = {
    name: text('name', 80),
    phone: text('phone', 20).replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, ''),
    town: text('town', 80),
    loan: text('loan', 40),
    amount: text('amount', 12).replace(/\D/g, ''),
  }
  const errors = {}
  if (!lead.name) errors.name = 'Enter your name.'
  if (!/^[6-9]\d{9}$/.test(lead.phone)) errors.phone = 'Enter a 10-digit mobile number.'
  if (!lead.town) errors.town = 'Enter your town or village.'
  if (!loans.some((l) => l.name === lead.loan)) errors.loan = 'Choose a loan.'
  return { lead, errors, ok: Object.keys(errors).length === 0 }
}

export const leadText = (l) =>
  `Name: ${l.name}\nMobile: ${l.phone}\nTown: ${l.town}\nLoan: ${l.loan}\nAmount: ${l.amount ? '₹' + Number(l.amount).toLocaleString('en-IN') : 'not given'}`
