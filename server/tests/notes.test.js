const request = require('supertest')
const app = require('../server')

test('gets all notes', async () => {
  const res = await request(app).get('/api/notes')

  expect(res.statusCode).toBe(200)
  expect(Array.isArray(res.body)).toBe(true)
})

test('gets notes for one ticket', async () => {
  const res = await request(app).get('/api/tickets/1/notes')

  expect(res.statusCode).toBe(200)
  expect(Array.isArray(res.body)).toBe(true)
})

test('creates a note', async () => {
  const res = await request(app)
    .post('/api/notes')
    .send({
      ticket_id: 1,
      note: 'Test note from SuperTest'
    })

  expect(res.statusCode).toBe(201)
  expect(res.body.note).toBe('Test note from SuperTest')
})