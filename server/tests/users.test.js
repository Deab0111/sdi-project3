const request = require('supertest')
const app = require('../server')

test('gets all users', async () => {
  const res = await request(app).get('/api/users')

  expect(res.statusCode).toBe(200)
  expect(Array.isArray(res.body)).toBe(true)
})

test('gets tickets for one user', async () => {
  const res = await request(app).get('/api/users/1/tickets')

  expect(res.statusCode).toBe(200)
  expect(Array.isArray(res.body)).toBe(true)
})