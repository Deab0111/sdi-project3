exports.up = function(knex) {
  return knex.schema.createTable('users', function(table) {
    table.increments('id').primary()
    table.string('name')
    table.string('rank')
    table.string('email')

    table.integer('unit_id')
      .unsigned()
      .references('id')
      .inTable('units')
  })
}

exports.down = function(knex) {
  return knex.schema.dropTable('users')
}