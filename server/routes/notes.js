const express = require('express')
const router = express.Router()
const db = require('../db/db')

// get all notes
router.get('/', async (req, res) => {
  try {
    const notes = await db('ticket_notes').select('*')
    res.json(notes)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// create note
router.post('/', async (req, res) => {
  try {
    const note = await db('ticket_notes')
      .insert(req.body)
      .returning('*')

    res.status(201).json(note[0])
  } catch (error) {
    console.log(error)
    res.status(503).json({ error: 'database error' })
  }
})

module.exports = router