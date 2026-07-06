exports.seed = async function(knex) {

  await knex('users').insert([
    {
      id: 1,
      name: 'John Smith',
      rank: 'SSgt',
      email: 'john.smith@us.af.mil',
      unit_id: 1
    },
    {
      id: 2,
      name: 'Jane Doe',
      rank: 'CPT',
      email: 'jane.doe@us.af.mil',
      unit_id: 2
    },
    {
      id: 3,
      name: 'Billy Bob',
      rank: 'SrA',
      email: 'billy.bob@us.af.mil',
      unit_id: 3
    }
  ])

}