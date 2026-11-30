var database = require("../database/config");

function listar() {
  var instrucaoSql = `SELECT id, nome, cidade, tipo, insignia, data_registro, vitorias, derrotas
FROM lider_ginasio ORDER BY data_registro;`;

  return database.executar(instrucaoSql);
}

function contarPokemon(){
    var instrucaoSql = 'SELECT COUNT(*) AS quantidade FROM pokemon;';

    return database.executar(instrucaoSql)
}

module.exports = {
    listar,
    contarPokemon
}