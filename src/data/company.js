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
  map: env.VITE_MAP || env.VITE_ADDRESS,
  cin: env.VITE_CIN,
}

export const whatsappLink =
  company.whatsapp &&
  `https://wa.me/91${company.whatsapp}?text=${encodeURIComponent('Hello, I would like to know about your loans.')}`

export const phoneText = `+91 ${company.phone.slice(0, 5)} ${company.phone.slice(5)}`

export const directionsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.map)}`
