const express = require('express')
const router = express.Router()
const db = require('../db/db')

// get all technicians
router.get('/', async (req, res) => {
  try {
    const technicians = await db('technicians').select('*')
    res.json(technicians)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// get tickets assigned to one technician
router.get('/:id/tickets', async (req, res) => {
  try {
    const tickets = await db('ticket_assignments')
      .join('tickets', 'ticket_assignments.ticket_id', 'tickets.id')
      .where('ticket_assignments.technician_id', req.params.id)
      .select('tickets.*')

    res.json(tickets)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// get one technician
router.get('/:id', async (req, res) => {
  try {
    const technician = await db('technicians')
      .where({ id: req.params.id })
      .first()

    if (!technician) {
      return res.status(404).json({ error: 'technician not found' })
    }

    res.json(technician)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// create technician
router.post('/', async (req, res) => {
  try {
    const technician = await db('technicians')
      .insert(req.body)
      .returning('*')

    res.status(201).json(technician[0])
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// update technician
router.put('/:id', async (req, res) => {
  try {
    const technician = await db('technicians')
      .where({ id: req.params.id })
      .update(req.body)
      .returning('*')

    if (technician.length === 0) {
      return res.status(404).json({ error: 'technician not found' })
    }

    res.json(technician[0])
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// delete technician
router.delete('/:id', async (req, res) => {
  try {
    const technician = await db('technicians')
      .where({ id: req.params.id })
      .del()
      .returning('*')

    if (technician.length === 0) {
      return res.status(404).json({ error: 'technician not found' })
    }

    res.json({ message: 'technician deleted' })
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

module.exports = router