const express = require('express')
const router = express.Router()
const db = require('../db/db')

// get all units
router.get('/', async (req, res) => {
  try {
    const units = await db('units').select('*')
    res.json(units)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// get tickets for one unit
router.get('/:id/tickets', async (req, res) => {
  try {
    const tickets = await db('tickets')
      .where({ unit_id: req.params.id })

    res.json(tickets)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// get one unit
router.get('/:id', async (req, res) => {
  try {
    const unit = await db('units')
      .where({ id: req.params.id })
      .first()

    if (!unit) {
      return res.status(404).json({ error: 'unit not found' })
    }

    res.json(unit)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// create unit
router.post('/', async (req, res) => {
  try {
    const newUnit = req.body

    const unit = await db('units')
      .insert(newUnit)
      .returning('*')

    res.status(201).json(unit[0])
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// update unit
router.put('/:id', async (req, res) => {
  try {
    const updatedUnit = await db('units')
      .where({ id: req.params.id })
      .update(req.body)
      .returning('*')

    if (updatedUnit.length === 0) {
      return res.status(404).json({ error: 'unit not found' })
    }

    res.json(updatedUnit[0])
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// delete unit
router.delete('/:id', async (req, res) => {
  try {
    const deletedUnit = await db('units')
      .where({ id: req.params.id })
      .del()
      .returning('*')

    if (deletedUnit.length === 0) {
      return res.status(404).json({ error: 'unit not found' })
    }

    res.json({ message: 'unit deleted' })
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

module.exports = router