export const nav = [
  ['/', 'Home'],
  ['/about', 'About us'],
  ['/services', 'Services'],
  ['/contact', 'Contact us'],
]

export const homeSections = [
  ['/#how', 'How it works'],
  ['/#papers', 'Documents'],
  ['/#questions', 'Questions'],
]

const photo = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=800`

export const loans = [
  {
    name: 'Business loan',
    text: 'Buy stock, add a machine or fix up the shop. For small traders, tailors, workshops and home businesses.',
    uses: ['Festival stock', 'Sewing machines and tools', 'Raw material', 'Counters and signboards'],
    image: photo(41373889),
    alt: 'A tailor cutting cloth at his sewing machine',
    service: {
      headline: 'Level up your hustle.',
      text: 'Stock up, buy a machine, or upgrade your work setup—built for small shops, tailors, and young side-hustles.',
      uses: [
        'Work laptops & creator gear',
        'Sewing machines & workshop tools',
        'Festival & retail inventory',
        'Shop counters & signboards',
      ],
    },
  },
  {
    name: 'Personal loan',
    text: 'For a wedding, a hospital bill, school fees or a repair at home that cannot wait.',
    uses: ['Medicines and tests', 'Books, uniforms and admission', 'Family functions', 'A leaking roof'],
    image: photo(8819146),
    alt: 'A girl in festive clothes hugging her father at home',
    service: {
      headline: 'Your goals, your pace.',
      text: 'Life doesn’t always wait for payday. We’re here for the moments that matter.',
      uses: [
        'Health emergencies and medical bills',
        'School fees, books and admissions',
        'Weddings and family celebrations',
        'Unexpected home repairs',
      ],
      image: '/loans/personal-loan.jpg',
      alt: 'Young woman planning for medical care, education, family celebrations, and home repairs',
    },
  },
  {
    name: 'Group loan',
    text: 'For women who earn together. Members take the loan as a group and stand by each other’s repayments.',
    uses: ['Tailoring and weaving', 'Dairy animals', 'Papad, pickle and snacks', 'Shared tools'],
    image: photo(41208170),
    alt: 'A group of women in sarees sitting together outside a house',
    service: {
      headline: 'Stronger together, always.',
      text: 'Built for women who build and earn together—borrow as a trusted group and back each other’s growth.',
      uses: [
        'Tailoring, weaving & boutique kits',
        'Homemade snacks, papad & pickles',
        'Shared craft & workshop tools',
        'Dairy & local micro-ventures',
      ],
    },
  },
  {
    name: 'Daily loan',
    text: 'Stock for the cart or stall in the morning, repaid in small amounts from each day’s sales.',
    uses: ['Vegetables and fruit', 'Tea and snacks', 'Flowers and puja items', 'Toys and small goods'],
    image: photo(13103276),
    alt: 'A smiling woman selling vegetables at a market',
    service: {
      headline: 'Morning stock, sorted daily.',
      text: 'Get fresh inventory for your stall, cart, or pop-up in the morning and repay smoothly from daily sales.',
      uses: [
        'Fresh vegetables & fruit baskets',
        'Chai, coffee & quick snacks',
        'Flowers & festive stall items',
        'Pop-up carts & daily essentials',
      ],
    },
  },
  {
    name: 'Appliance loan',
    text: 'Bring home a fridge, a washing machine or furniture now and pay for it in instalments.',
    uses: ['Coolers and fans', 'Televisions', 'Mixers and gas stoves', 'Beds and cupboards'],
    image: photo(5591639),
    alt: 'A woman loading a washing machine at home',
    service: {
      headline: 'Upgrade your space today.',
      text: 'Bring home a study laptop, fridge, washing machine, or room setup now and pay in comfortable monthly steps.',
      uses: [
        'Student laptops & headphones',
        'Fridges & cooling appliances',
        'Washing machines & home care',
        'Study desks, furniture & smart TVs',
      ],
    },
  },
]

export const loanId = (loan) => loan.name.toLowerCase().replace(' ', '-')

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
