var database = require("../database/config");

function listar() {
  var instrucaoSql = `SELECT id, nome, cidade, tipo, insignia, data_registro, vitorias, derrotas
FROM lider_ginasio ORDER BY data_registro;`;

  return database.executar(instrucaoSql);
}

function buscarLiderPorId(id) {
  var instrucaoSql = `
        SELECT
            id,
            nome,
            sexo,
            cidade,
            tipo,
            insignia,
            data_registro
        FROM lider_ginasio
        WHERE id = ${id};`;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);

    return database.executar(instrucaoSql);
}

function contarPokemon() {
  var instrucaoSql = 'SELECT COUNT(*) AS quantidade FROM pokemon;';

  return database.executar(instrucaoSql)
}

function cadastrar(nome, sexo, cidade, tipo, insignia, vitorias, derrotas) {
  var instrucaoSql = `
INSERT INTO lider_ginasio
  (nome, sexo, cidade, tipo, insignia, vitorias, derrotas)
VALUES
  ('${nome}', '${sexo}', '${cidade}', '${tipo}', 
  '${insignia}', ${vitorias}, ${derrotas});`;

  console.log("Executando a instrução SQL: " + instrucaoSql);

  return database.executar(instrucaoSql);
}

function cadastrarPokemon(nome, nivel, tipo_primario, tipo_secundario, lider_ginasio_id){
  var tipoSecundario = tipo_secundario == null || tipo_secundario === ""
    ? "NULL"
    : `'${tipo_secundario}'`;

  var instrucaoSql = `
  INSERT INTO pokemon 
    (nome, nivel, tipo_primario, tipo_secundario, lider_ginasio_id)
  VALUES
    ('${nome}',${nivel},'${tipo_primario}',${tipoSecundario},${lider_ginasio_id})`;

  console.log("Executando a instrução SQL: " + instrucaoSql);

  return database.executar(instrucaoSql);
}

function contarLideres() {
    var instrucaoSql = `
        SELECT COUNT(*) AS quantidade
        FROM lider_ginasio;
    `;

    return database.executar(instrucaoSql);
}

function contarPokemonPorLider(lider_ginasio_id){
  var instrucaoSql = `
  SELECT COUNT(*) AS quantidade
  FROM pokemon
  WHERE lider_ginasio_id = ${lider_ginasio_id};`;

  console.log("Executando a instrução SQL: " + instrucaoSql)

  return database.executar(instrucaoSql);
}

function buscarPokemonPorLider(lider_ginasio_id) {
    var instrucaoSql = `
        SELECT
            id,
            nome,
            nivel,
            tipo_primario,
            tipo_secundario
        FROM pokemon
        WHERE lider_ginasio_id = ${lider_ginasio_id}
        ORDER BY id;
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);

    return database.executar(instrucaoSql);
}

function excluirLider(id) {
    var instrucaoSql = `
        DELETE FROM lider_ginasio
        WHERE id = ${id};
    `;

    console.log("Executando a instrução SQL: \n" + instrucaoSql);

    return database.executar(instrucaoSql);
}

module.exports = {
  listar,
  contarPokemon,
  cadastrar,
  contarLideres,
  cadastrarPokemon,
  contarPokemonPorLider,
  buscarLiderPorId,
  buscarPokemonPorLider,
  excluirLider
}