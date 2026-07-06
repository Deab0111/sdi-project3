const request = require('supertest')
const app = require('../server')

test('saves user id in a cookie', async () => {
  const res = await request(app).get('/api/login/1')

  expect(res.statusCode).toBe(200)
  expect(res.headers['set-cookie']).toBeDefined()
})

test('gets current user from cookie', async () => {
  const agent = request.agent(app)

  await agent.get('/api/login/1')

  const res = await agent.get('/api/current-user')

  expect(res.statusCode).toBe(200)
  expect(res.body.userId).toBe('1')
})