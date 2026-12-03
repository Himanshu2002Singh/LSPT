// Company details come from .env (see .env.example). The browser reads them
// through Vite; the call-back email function reads them from the server.
const env = import.meta.env ?? process.env
const mobile = (value = '') => value.replace(/\D/g, '').slice(-10)

export const company = {
  name: 'Laccho Solutions Private Limited',
  email: env.VITE_EMAIL || 'lspt1016@gmail.com',
  phone: mobile(env.VITE_PHONE),
  whatsapp: mobile(env.VITE_WHATSAPP || env.VITE_PHONE),
  address: env.VITE_ADDRESS,
  cin: env.VITE_CIN,
}

const photo = (id, w, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`

export const loans = [
  {
    name: 'Business loan',
    text: 'Buy stock, add a machine or fix up the shop. For small traders, tailors, workshops and home businesses.',
    image: photo('1691690803358-64d463845bf0', 1100, 720),
    alt: 'A sewing machine on a work table',
  },
  {
    name: 'Personal loan',
    text: 'For a wedding, a hospital bill, school fees or a repair at home that cannot wait.',
    image: photo('1533253386197-6b67a7238177', 800, 720),
    alt: 'A yellow house with a carved wooden door',
  },
  {
    name: 'Group loan',
    text: 'For women who earn together. Members take the loan as a group and stand by each other’s repayments.',
    image: photo('1794667758054-25965a6a4de1', 800, 600),
    alt: 'Orange cloth being woven on a handloom',
  },
  {
    name: 'Daily loan',
    text: 'Stock for the cart or stall in the morning, repaid in small amounts from each day’s sales.',
    image: photo('1519355357922-1dfb572ee127', 800, 600),
    alt: 'A street cart piled with fruit',
  },
  {
    name: 'Appliance loan',
    text: 'Bring home a fridge, a washing machine or furniture now and pay for it in instalments.',
    image: photo('1642497589194-b0c5f6e16db4', 800, 600),
    alt: 'A kitchen with a new fridge',
  },
]

export const steps = [
  ['Ask for a call', 'Leave your name and mobile number. It takes a minute.'],
  ['Talk it through', 'We ask what the money is for and what you can comfortably repay.'],
  ['Read the offer', 'You see the rate, every charge and all the instalment dates in writing.'],
  ['Get the money', 'If you agree and sign, the loan is paid into your bank account.'],
]

export const papers = [
  ['aadhaar', 'Aadhaar card', 'or e-Aadhaar'],
  ['pan', 'PAN card', 'or Form 60'],
  ['bank', 'Bank passbook', 'or a cancelled cheque'],
  ['address', 'Address proof', 'and a photograph'],
  ['income', 'Income proof', 'for some loans'],
]

export const askFor = [
  ['Key Fact Statement', 'It shows the full yearly cost.'],
  ['The lender’s name', 'It must match your agreement.'],
  ['Every instalment date', 'So you can plan for each one.'],
  ['A receipt each time you pay', 'Keep them until the loan is closed.'],
]

export const faqs = [
  ['How long does approval take?', 'It depends on the loan and how quickly your documents can be checked. Ask us for a date on the first call.'],
  ['Do I need to pledge gold or property?', 'Tell us what you need on the call. If a loan needs security or a guarantor, you will know before you apply.'],
  ['What if I cannot pay an instalment?', 'Call us before the due date. Late charges, if any, are listed in your Key Fact Statement, so there are no surprises.'],
  ['Can I close the loan early?', 'Yes. Your Key Fact Statement says whether there is a charge for closing early. Ask us for the exact closing amount first.'],
  ['Do I pay anything to apply?', 'Never send money to a personal account or UPI ID to get a loan approved. If anyone asks you to, email us straight away.'],
]
