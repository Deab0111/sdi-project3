exports.seed = async function(knex) {

  await knex('tickets').insert([
    {
      id: 1,
      title: 'Computer will not boot',
      description: 'Desktop does not power on.',
      status: 'Open',
      priority: 'High',
      category: 'Hardware',
      user_id: 1,
      unit_id: 1
    },
    {
      id: 2,
      title: 'Cannot access email',
      description: 'Outlook keeps asking for password.',
      status: 'Open',
      priority: 'Medium',
      category: 'Software',
      user_id: 2,
      unit_id: 2
    },
    {
      id: 3,
      title: 'Printer offline',
      description: 'Printer is not responding.',
      status: 'Closed',
      priority: 'Low',
      category: 'Network',
      user_id: 3,
      unit_id: 3
    }
  ])

}