const express = require('express')
const router = express.Router()
const db = require('../db/db')

// get all tickets, or filter tickets
router.get('/', async (req, res) => {
  try {
    let query = db('tickets')

    if (req.query.status) {
      query = query.where('status', req.query.status)
    }

    if (req.query.priority) {
      query = query.where('priority', req.query.priority)
    }

    if (req.query.category) {
      query = query.where('category', req.query.category)
    }

    const tickets = await query

    res.json(tickets)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// get technicians assigned to one ticket
router.get('/:id/technicians', async (req, res) => {
  try {
    const technicians = await db('ticket_assignments')
      .join('technicians', 'ticket_assignments.technician_id', 'technicians.id')
      .where('ticket_assignments.ticket_id', req.params.id)
      .select('technicians.*')

    res.json(technicians)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// get notes for one ticket
router.get('/:id/notes', async (req, res) => {
  try {
    const notes = await db('ticket_notes')
      .where({ ticket_id: req.params.id })

    res.json(notes)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// get one ticket
router.get('/:id', async (req, res) => {
  try {
    const ticket = await db('tickets')
      .where({ id: req.params.id })
      .first()

    if (!ticket) {
      return res.status(404).json({ error: 'ticket not found' })
    }

    res.json(ticket)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// create ticket
router.post('/', async (req, res) => {
  try {
    const newTicket = req.body

    const ticket = await db('tickets')
      .insert(newTicket)
      .returning('*')

    res.status(201).json(ticket[0])
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// update ticket
router.put('/:id', async (req, res) => {
  try {
    const updatedTicket = await db('tickets')
      .where({ id: req.params.id })
      .update(req.body)
      .returning('*')

    if (updatedTicket.length === 0) {
      return res.status(404).json({ error: 'ticket not found' })
    }

    res.json(updatedTicket[0])
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// delete ticket
router.delete('/:id', async (req, res) => {
  try {
    const deletedTicket = await db('tickets')
      .where({ id: req.params.id })
      .del()
      .returning('*')

    if (deletedTicket.length === 0) {
      return res.status(404).json({ error: 'ticket not found' })
    }

    res.json({ message: 'ticket deleted' })
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

module.exports = router