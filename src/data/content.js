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

export const loans = [
  {
    name: 'Business loan',
    text: 'Stock up, upgrade your setup, or scale your space. Built for city shops, cafés, studios, and side-hustles.',
    uses: ['Work laptops & studio gear', 'Inventory & festive stock', 'Shop interiors & counters', 'Packaging & branding'],
    image: '/loans/business-loan.jpg',
    alt: 'Young urban Indian entrepreneur smiling beside a laptop and product boxes in a modern studio shop',
    service: {
      headline: 'Level up your hustle.',
      text: 'Stock up, upgrade your gear, or expand your space—built for urban shops, studios, cafés, and young founders.',
      uses: [
        'Work laptops & creator gear',
        'Retail & festive inventory',
        'Storefront interiors & counters',
        'Packaging, equipment & branding',
      ],
    },
  },
  {
    name: 'Personal loan',
    text: 'Life doesn’t always wait for payday. For medical needs, course or school fees, celebrations, and home fixes.',
    uses: ['Health emergencies and medical bills', 'School fees, books and admissions', 'Weddings and family celebrations', 'Unexpected home repairs'],
    image: '/loans/personal-loan.jpg',
    alt: 'Young urban Indian woman thinking about health, education, family moments, and home repairs',
    service: {
      headline: 'Your goals, your pace.',
      text: 'Life doesn’t always wait for payday. We’re here for the moments that matter.',
      uses: [
        'Health emergencies and medical bills',
        'School fees, books and admissions',
        'Weddings and family celebrations',
        'Unexpected home repairs',
      ],
    },
  },
  {
    name: 'Group loan',
    text: 'For women-led groups and co-founders building together—borrow as a team and back each other’s growth.',
    uses: ['Boutique & design studios', 'Food & baking ventures', 'Shared laptops & tools', 'Team working capital'],
    image: '/loans/group-loan.jpg',
    alt: 'Three young urban Indian women collaborating around a sunlit studio table with a laptop',
    service: {
      headline: 'Stronger together, always.',
      text: 'Built for women who build and earn together—borrow as a trusted group and back each other’s next milestone.',
      uses: [
        'Boutique, fashion & design studios',
        'Home-bakery, cloud-kitchen & food brands',
        'Shared studio gear & laptops',
        'Collective working capital',
      ],
    },
  },
  {
    name: 'Daily loan',
    text: 'Quick morning capital for city cafés, kiosks, and pop-up counters—repaid smoothly from daily sales.',
    uses: ['Café & bakery supplies', 'Daily retail stock', 'Packaging & takeaway boxes', 'Pop-up & event counters'],
    image: '/loans/daily-loan.jpg',
    alt: 'Smiling young urban Indian café owner holding a coffee cup behind a modern sunlit counter',
    service: {
      headline: 'Morning stock, sorted daily.',
      text: 'Keep your café, retail kiosk, or pop-up counter stocked every morning and repay smoothly from daily sales.',
      uses: [
        'Fresh café & bakery supplies',
        'Fast-moving daily retail stock',
        'Takeaway cups & packaging',
        'Pop-up & weekend market counters',
      ],
    },
  },
  {
    name: 'Appliance loan',
    text: 'Upgrade your laptop, study desk, fridge, or home essentials today and pay in easy monthly instalments.',
    uses: ['Laptops & study gear', 'Fridges & ACs', 'Washing machines', 'Smart TVs & furniture'],
    image: '/loans/appliance-loan.jpg',
    alt: 'Young urban Indian woman smiling at a bright minimalist apartment desk with a laptop and headphones',
    service: {
      headline: 'Upgrade your space today.',
      text: 'Bring home a study laptop, fridge, washing machine, or apartment setup now and pay in comfortable monthly steps.',
      uses: [
        'Student laptops & headphones',
        'Fridges, ACs & cooling appliances',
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
