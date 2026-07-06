const request = require('supertest')
const app = require('../server')

test('gets all units', async () => {
  const res = await request(app).get('/api/units')

  expect(res.statusCode).toBe(200)
  expect(Array.isArray(res.body)).toBe(true)
})

test('gets tickets for one unit', async () => {
  const res = await request(app).get('/api/units/1/tickets')

  expect(res.statusCode).toBe(200)
  expect(Array.isArray(res.body)).toBe(true)
})