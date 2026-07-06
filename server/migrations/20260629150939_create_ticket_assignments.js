exports.up = function(knex) {
  return knex.schema.createTable('ticket_assignments', function(table) {
    table.increments('id').primary()

    table.integer('ticket_id')
      .unsigned()
      .references('id')
      .inTable('tickets')

    table.integer('technician_id')
      .unsigned()
      .references('id')
      .inTable('technicians')
  })
}

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('ticket_assignments')
}