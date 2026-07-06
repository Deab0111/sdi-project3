exports.up = function(knex) {
  return knex.schema.createTable('units', function(table) {
    table.increments('id').primary()
    table.string('name')
    table.string('location')
  })
}

exports.down = function(knex) {
  return knex.schema.dropTable('units')
}