exports.seed = async function(knex) {


  await knex('ticket_notes').del()
  await knex('ticket_assignments').del()
  await knex('tickets').del()
  await knex('users').del()
  await knex('units').del()

  await knex('units').insert([
    {
      id: 1,
      name: 'Unit 1',
      location: 'Barksdale'
    },
    {
      id: 2,
      name: 'Unit 2',
      location: 'Minot'
    },
    {
      id: 3,
      name: 'Unit 3',
      location: 'Offutt'
    }
  ])

}