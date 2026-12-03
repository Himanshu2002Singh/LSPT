import nodemailer from 'nodemailer'
import { company } from '../src/data/company.js'
import { leadText, parseLead } from '../src/utils/lead.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  if (req.body?.website) return res.status(204).end() // hidden field: only bots fill it

  const { lead, errors, ok } = parseLead(req.body)
  if (!ok) return res.status(400).json({ errors })

  const { SMTP_USER: user, SMTP_PASS: pass } = process.env
  if (!user || !pass) return res.status(503).end()

  try {
    await nodemailer.createTransport({ service: 'gmail', auth: { user, pass } }).sendMail({
      from: user,
      to: company.email,
      subject: `Call back: ${lead.name}, ${lead.loan}`,
      text: leadText(lead),
    })
    res.status(204).end()
  } catch (err) {
    console.error('Lead email failed:', err.message)
    res.status(502).end()
  }
}
