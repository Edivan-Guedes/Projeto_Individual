var express = require("express");
var router = express.Router();

var dashboardController = require("../controllers/dashboardController");

router.get("/listar", function (req, res) {
    dashboardController.listar(req, res);
});

router.get("/contar-pokemon", function(req, res){
    dashboardController.contarPokemon(req, res);
});

router.post("/cadastrar", function (req, res) {
    dashboardController.cadastrar(req, res);
});

router.post("/cadastrar-pokemon", function (req, res) {
    dashboardController.cadastrarPokemon(req, res);
});

router.get("/lider/:id", function (req, res) {
    dashboardController.buscarLiderPorId(req, res);
});

router.get("/pokemon/:idLider", function (req, res) {
    dashboardController.buscarPokemonPorLider(req, res);
});

router.delete("/lider/:id", function (req, res) {
    dashboardController.excluirLider(req, res);
});

module.exports = router;