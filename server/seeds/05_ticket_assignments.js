exports.seed = async function(knex) {

  await knex('ticket_assignments').insert([
    {
      id: 1,
      ticket_id: 1,
      technician_id: 1
    },
    {
      id: 2,
      ticket_id: 2,
      technician_id: 3
    },
    {
      id: 3,
      ticket_id: 3,
      technician_id: 2
    }
  ])
}