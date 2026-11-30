var dashboardModel = require("../models/dashboardModel");

function listar(req, res) {
    dashboardModel.listar().then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(200).json([]);
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar os líderes: ", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function contarPokemon(req, res) {
    dashboardModel.contarPokemon()
        .then(function (resultado){
            res.status(200).json(resultado)
        })
        .catch(function(erro){
            console.error("Erro ao contar Pokemon:", erro);
            res.status(500).json({erro: "Erro ao consultar Pokemon" });
        });
}

module.exports = {
    listar,
    contarPokemon
}