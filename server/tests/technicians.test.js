const request = require('supertest')
const app = require('../server')

test('gets all technicians', async () => {
  const res = await request(app).get('/api/technicians')

  expect(res.statusCode).toBe(200)
  expect(Array.isArray(res.body)).toBe(true)
})

test('gets technicians for one ticket', async () => {
  const res = await request(app).get('/api/tickets/1/technicians')

  expect(res.statusCode).toBe(200)
  expect(Array.isArray(res.body)).toBe(true)
})

test('gets tickets for one technician', async () => {
  const res = await request(app).get('/api/technicians/1/tickets')

  expect(res.statusCode).toBe(200)
  expect(Array.isArray(res.body)).toBe(true)
})