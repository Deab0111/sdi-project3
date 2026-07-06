const request = require('supertest')
const app = require('../server')

test('gets all tickets', async () => {
  const res = await request(app).get('/api/tickets')

  expect(res.statusCode).toBe(200)
  expect(Array.isArray(res.body)).toBe(true)
})

test('gets one ticket', async () => {
  const res = await request(app).get('/api/tickets/1')

  expect(res.statusCode).toBe(200)
  expect(res.body).toHaveProperty('id')
})

test('returns 404 for missing ticket', async () => {
  const res = await request(app).get('/api/tickets/999999')

  expect(res.statusCode).toBe(404)
})

let testTicketId

test('creates a ticket', async () => {
  const res = await request(app)
    .post('/api/tickets')
    .send({
      title: 'Test ticket',
      description: 'This is from the test file',
      status: 'Open',
      priority: 'Low',
      category: 'Test',
      user_id: 1,
      unit_id: 1
    })

  expect(res.statusCode).toBe(201)
  expect(res.body.title).toBe('Test ticket')

  testTicketId = res.body.id
})

test('updates a ticket', async () => {
  const res = await request(app)
    .put('/api/tickets/1')
    .send({
      status: 'Closed'
    })

  expect(res.statusCode).toBe(200)
  expect(res.body.status).toBe('Closed')
})

test('deletes a ticket', async () => {
  const res = await request(app)
    .delete(`/api/tickets/${testTicketId}`)

  expect(res.statusCode).toBe(200)
  expect(res.body.message).toBe('ticket deleted')
})

test('returns 404 for bad route', async () => {
  const res = await request(app).get('/api/not-real')

  expect(res.statusCode).toBe(404)
})