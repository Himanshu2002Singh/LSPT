import test from 'node:test'
import assert from 'node:assert/strict'
import { schedule } from '../src/utils/loan.js'
import { parseLead } from '../src/utils/lead.js'
import handler from '../api/lead.js'

test('instalments clear the loan exactly', () => {
  const s = schedule(50000, 24, 12)
  assert.equal(Math.round(s.emi), 4728) // same figure as a standard bank EMI table
  assert.equal(s.owed.length, 13)
  assert.ok(s.owed[12] < 0.01)
})

const good = { name: 'Asha', phone: '+91 98765 43210', town: 'Alwar', loan: 'Group loan', amount: '50,000' }

test('lead accepts common ways of writing a mobile number', () => {
  for (const phone of ['9876543210', '09876543210', '+91 98765-43210'])
    assert.equal(parseLead({ ...good, phone }).lead.phone, '9876543210')
  assert.ok(parseLead({ ...good, phone: '12345' }).errors.phone)
  assert.ok(parseLead(undefined).errors.name)
})

const call = async (method, body) => {
  const res = { status(c) { this.code = c; return this }, json() { return this }, end() { return this } }
  await handler({ method, body }, res)
  return res.code
}

test('lead endpoint rejects bad requests and reports missing mail setup', async () => {
  delete process.env.SMTP_USER
  assert.equal(await call('GET'), 405)
  assert.equal(await call('POST', {}), 400)
  assert.equal(await call('POST', good), 503)
})
