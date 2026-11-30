var express = require("express");
var router = express.Router();

var dashboardController = require("../controllers/dashboardController");

router.get("/listar", function (req, res) {
    dashboardController.listar(req, res);
});

router.get("/contar-pokemon", function(req, res){
    dashboardController.contarPokemon(req, res);
});

module.exports = router;