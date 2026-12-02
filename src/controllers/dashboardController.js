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

function buscarLiderPorId(req, res) {

    var id = req.params.id;

    // Verifica se o ID é um número inteiro positivo
    if (
        !Number.isInteger(Number(id)) ||
        Number(id) <= 0
    ) {
        return res.status(400).json({
            erro: "ID do líder inválido."
        });
    }

    dashboardModel.buscarLiderPorId(Number(id))
        .then(function (resultado) {

            if (resultado.length === 0) {
                return res.status(404).json({
                    erro: "Líder não encontrado."
                });
            }

            res.status(200).json(resultado[0]);
        })
        .catch(function (erro) {
            console.error("Erro ao buscar líder:", erro);

            res.status(500).json({
                erro: "Erro ao consultar os dados do líder."
            });
        });
}



function cadastrar(req, res) {

    var nome = req.body.nome;
    var sexo = req.body.sexo;
    var cidade = req.body.cidade;
    var tipo = req.body.tipo;
    var insignia = req.body.insignia;
    var vitorias = req.body.vitorias;
    var derrotas = req.body.derrotas;

    if (
        !nome || !nome.trim() ||
        !cidade || !cidade.trim() ||
        !tipo || !tipo.trim() ||
        !insignia || !insignia.trim()
    ) {
        return res.status(400).json({
            erro: "Preencha todos os campos obrigatórios."
        });
    }

    if (
        vitorias === "" || derrotas === "" ||
        vitorias == null || derrotas == null ||
        !Number.isInteger(Number(vitorias)) ||
        !Number.isInteger(Number(derrotas)) ||
        Number(vitorias) < 0 ||
        Number(derrotas) < 0
    ) {
        return res.status(400).json({
            erro: "Vitórias e derrotas devem ser números inteiros maiores ou iguais a zero."
        });
    }

    dashboardModel.contarLideres()
        .then(function (resultadoContagem) {

            var quantidade = resultadoContagem[0].quantidade;

            if (quantidade >= 8) {
                return res.status(409).json({
                    erro: "O limite de oito líderes já foi atingido."
                });
            }

            dashboardModel.cadastrar(
                nome, sexo, cidade, tipo, insignia,
                Number(vitorias), Number(derrotas)
            )
                .then(function (resultado) {
                    res.status(201).json(resultado);
                })
                .catch(function (erro) {
                    console.error("Erro ao cadastrar o líder:", erro);

                    if (erro.code === "ER_DUP_ENTRY") {
                        return res.status(409).json({
                            erro: "Já existe um líder com esse nome."
                        });
                    }

                    res.status(500).json({
                        erro: "Erro ao cadastrar o líder."
                    });
                });
        })
        .catch(function (erro) {
            console.error("Erro ao contar os líderes:", erro);

            res.status(500).json({
                erro: "Erro ao verificar o limite de líderes."
            });
        });
}

function cadastrarPokemon(req, res) {

    var nome = req.body.nome;
    var nivel = req.body.nivel;
    var tipo_primario = req.body.tipo_primario;
    var tipo_secundario = req.body.tipo_secundario;
    var lider_ginasio_id = req.body.lider_ginasio_id;

    if (
        !nome || !nome.trim() ||
        !tipo_primario || !tipo_primario.trim() ||
        nivel == null || nivel === "" ||
        lider_ginasio_id == null || lider_ginasio_id === ""
    ) {
        return res.status(400).json({
            erro: "Preencha todos os campos obrigatórios."
        });
    }

    if (
        !Number.isInteger(Number(nivel)) ||
        Number(nivel) < 1 ||
        Number(nivel) > 100
    ) {
        return res.status(400).json({
            erro: "O nível deve ser um número inteiro entre 1 e 100."
        });
    }

    if (
        !Number.isInteger(Number(lider_ginasio_id)) ||
        Number(lider_ginasio_id) <= 0
    ) {
        return res.status(400).json({
            erro: "Selecione um líder válido."
        });
    }

    dashboardModel.contarPokemonPorLider(Number(lider_ginasio_id))
        .then(function (resultadoContagem) {

            var quantidade = resultadoContagem[0].quantidade;

            if (quantidade >= 6) {
                return res.status(409).json({
                    erro: "Este líder já possui o limite de seis Pokémon."
                });
            }

            dashboardModel.cadastrarPokemon(
                nome,
                Number(nivel),
                tipo_primario,
                tipo_secundario,
                Number(lider_ginasio_id)
            )

                .then(function (resultado) {
                    res.status(201).json(resultado);
                })
                .catch(function (erro) {
                    console.error("Erro ao cadastrar Pokemon:", erro);

                    if (erro.code === "ER_NO_REFERENCED_ROW_2") {
                        return res.status(400).json({
                            erro: "O lider selecionado não existe."
                        });
                    }

                    res.status(500).json({
                        erro: "Erro ao cadastrar Pokemon."
                    });
                });
        })
        .catch(function (erro) {
            console.error("Erro ao contar os pokemon do lider", erro);

            res.status(500).json({
                erro: "Erro ao verificar a equipe do lider"
            });
        });

}

function contarPokemon(req, res) {
    dashboardModel.contarPokemon()
        .then(function (resultado) {
            res.status(200).json(resultado)
        })
        .catch(function (erro) {
            console.error("Erro ao contar Pokemon:", erro);
            res.status(500).json({ erro: "Erro ao consultar Pokemon" });
        });
}


function buscarPokemonPorLider(req, res) {

    var idLider = req.params.idLider;

    // Verifica se o ID do líder é válido
    if (
        !Number.isInteger(Number(idLider)) ||
        Number(idLider) <= 0
    ) {
        return res.status(400).json({
            erro: "ID do líder inválido."
        });
    }

    dashboardModel.buscarPokemonPorLider(Number(idLider))
        .then(function (resultado) {
            res.status(200).json(resultado);
        })
        .catch(function (erro) {
            console.error("Erro ao buscar Pokémon do líder:", erro);

            res.status(500).json({
                erro: "Erro ao consultar a equipe Pokémon."
            });
        });
}


function excluirLider(req, res) {

    var id = req.params.id;

    // Verifica se o ID é um número inteiro positivo
    if (
        !Number.isInteger(Number(id)) ||
        Number(id) <= 0
    ) {
        return res.status(400).json({
            erro: "ID do líder inválido."
        });
    }

    dashboardModel.excluirLider(Number(id))
        .then(function (resultado) {

            // Verifica se algum líder foi excluído
            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    erro: "Líder não encontrado."
                });
            }

            res.status(200).json({
                mensagem: "Líder excluído com sucesso."
            });
        })
        .catch(function (erro) {
            console.error("Erro ao excluir líder:", erro);

            res.status(500).json({
                erro: "Erro ao excluir o líder."
            });
        });
}


module.exports = {
    listar,
    contarPokemon,
    cadastrar,
    cadastrarPokemon,
    buscarLiderPorId,
    buscarPokemonPorLider,
    excluirLider
}