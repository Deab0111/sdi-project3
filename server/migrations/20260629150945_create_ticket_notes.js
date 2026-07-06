exports.up = function(knex) {
  return knex.schema.createTable('ticket_notes', function(table) {
    table.increments('id').primary()

    table.integer('ticket_id')
      .unsigned()
      .references('id')
      .inTable('tickets')

    table.text('note')
  })
}

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('ticket_notes')
}