const express = require('express')
const router = express.Router()
const db = require('../db/db')

// get all users
router.get('/', async (req, res) => {
  try {
    const users = await db('users').select('*')
    res.json(users)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// get tickets for one user
router.get('/:id/tickets', async (req, res) => {
  try {
    const tickets = await db('tickets')
      .where({ user_id: req.params.id })

    res.json(tickets)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// get one user
router.get('/:id', async (req, res) => {
  try {
    const user = await db('users')
      .where({ id: req.params.id })
      .first()

    if (!user) {
      return res.status(404).json({ error: 'user not found' })
    }

    res.json(user)
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// create user
router.post('/', async (req, res) => {
  try {
    const newUser = req.body

    const user = await db('users')
      .insert(newUser)
      .returning('*')

    res.status(201).json(user[0])
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// update user
router.put('/:id', async (req, res) => {
  try {
    const updatedUser = await db('users')
      .where({ id: req.params.id })
      .update(req.body)
      .returning('*')

    if (updatedUser.length === 0) {
      return res.status(404).json({ error: 'user not found' })
    }

    res.json(updatedUser[0])
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

// delete user
router.delete('/:id', async (req, res) => {
  try {
    const deletedUser = await db('users')
      .where({ id: req.params.id })
      .del()
      .returning('*')

    if (deletedUser.length === 0) {
      return res.status(404).json({ error: 'user not found' })
    }

    res.json({ message: 'user deleted' })
  } catch (error) {
    res.status(503).json({ error: 'database error' })
  }
})

module.exports = router