exports.up = function(knex) {
  return knex.schema.createTable('tickets', function(table) {
    table.increments('id').primary()

    table.string('title')
    table.text('description')

    table.string('status')
    table.string('priority')
    table.string('category')

    table.integer('user_id')
      .unsigned()
      .references('id')
      .inTable('users')

    table.integer('unit_id')
      .unsigned()
      .references('id')
      .inTable('units')
  })
}

exports.down = function(knex) {
  return knex.schema.dropTable('tickets')
}