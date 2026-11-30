var usuarioModel = require("../models/usuarioModel");

function autenticar(req, res) {
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    // Validação dos campos
    if (!email || email.trim() === "") {
        res.status(400).send("Seu e-mail está vazio!");
    } else if (!senha || senha.trim() === "") {
        res.status(400).send("Sua senha está vazia!");
    } else {

        usuarioModel.autenticar(email, senha)
            .then(
                function (resultadoAutenticar) {
                    console.log(`\nResultados encontrados: ${resultadoAutenticar.length}`);
                    console.log(`Resultados: ${JSON.stringify(resultadoAutenticar)}`); // transforma JSON em String

                    if (resultadoAutenticar.length == 1) {

                        // Administrador encontrado no banco
                        res.status(200).json({
                            id: resultadoAutenticar[0].id,
                            nome: resultadoAutenticar[0].nome,
                            email: resultadoAutenticar[0].email
                        });

                    } else if (resultadoAutenticar.length == 0) {

                        // Credenciais incorretas
                        res.status(403).send("E-mail e/ou senha inválidos!");

                    } else {

                        // Situação inesperada
                        res.status(500).send(
                            "Mais de um usuário encontrado com essas credenciais!"
                        );
                    }
                }
            ).catch(
                function (erro) {
                    console.log(erro);
                    console.log("\nHouve um erro ao realizar o login! Erro: ", erro.sqlMessage);
                    res.status(500).json(erro.sqlMessage);
                }
            );
    }

}

function cadastrar(req, res) {
    // Crie uma variável que vá recuperar os valores do arquivo cadastro.html
    var nome = req.body.nomeServer;
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    // Faça as validações dos valores
    if (!nome || nome.trim() === "") {
        res.status(400).send("Seu nome está vazio");
    } else if (!email || email.trim() === "") {
        res.status(400).send("Seu email está vazio");
    } else if (!senha || senha.trim() === "") {
        res.status(400).send("Sua senha está vazia");
    } else {

        // Passe os valores como parâmetro e vá para o arquivo usuarioModel.js
        usuarioModel.cadastrar(nome, email, senha)
            .then(function (resultado) {
                res.json(resultado);
            })
            .catch(function (erro) {

                console.log("Erro ao cadastrar usuário:", erro);

                // Verifica se o e-mail já existe no banco
                if (erro.code === "ER_DUP_ENTRY") {
                    res.status(409).send("Este email já está cadastrado!");
                } else {
                    res.status(500).send("Erro ao realizar cadastro!");
                }

            });
    }
}

module.exports = {
    autenticar,
    cadastrar
}