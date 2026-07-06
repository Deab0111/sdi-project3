exports.seed = async function(knex) {

  await knex('ticket_notes').insert([
    {
      id: 1,
      ticket_id: 1,
      note: 'Checked the power cable and confirmed the machine does not turn on.'
    },
    {
      id: 2,
      ticket_id: 1,
      note: 'Submitted request for replacement power supply.'
    },
    {
      id: 3,
      ticket_id: 2,
      note: 'Reset user password and had user test Outlook login.'
    }
  ])
}