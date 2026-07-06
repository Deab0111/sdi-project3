exports.seed = async function(knex) {

  await knex('technicians').del()

  await knex('technicians').insert([
    {
      id: 1,
      name: 'Alex Deab',
      email: 'alex.deab@us.af.mil',
      specialty: 'Hardware'
    },
    {
      id: 2,
      name: 'Timmy Tom',
      email: 'timmy.tom@us.af.mil',
      specialty: 'Network'
    },
    {
      id: 3,
      name: 'Jim Joe',
      email: 'jim.joe@us.af.mil',
      specialty: 'Software'
    }
  ])
}