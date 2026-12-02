/* ==========================================================================
   LEAGUE SCOUT — CADASTRO DE LÍDERES (REQ-007)
   Validações do formulário no navegador, envio para a API e mensagens.

   O envio acontece em duas etapas: primeiro o formulário é validado
   localmente; se estiver correto, os dados são enviados por POST para
   /dashboard/cadastrar. Nenhum campo é limpo antes da confirmação do servidor.

   Seções:
   - Constantes
   - Mensagens
   - Validações
   - Envio para a API
   - Inicialização
   ========================================================================== */

// Os 18 tipos disponíveis no seletor, na ordem definida na REQ-007.
var TIPOS_POKEMON = [
  "Normal", "Fogo", "Água", "Elétrico", "Planta", "Gelo",
  "Lutador", "Veneno", "Terra", "Voador", "Psíquico", "Inseto",
  "Pedra", "Fantasma", "Dragão", "Sombrio", "Aço", "Fada"
];

// Guarda o primeiro campo com erro para devolver o foco ao usuário.
var primeiroCampoInvalido = null;

/* ==========================================================================
   MENSAGENS
   ========================================================================== */

// Limpa todos os destaques e mensagens antes de cada tentativa de envio.
function limparErros() {
  var campos = document.querySelectorAll(".campo-lider input, .campo-lider select");

  campos.forEach(function (campo) {
    campo.classList.remove("campo-invalido");
    campo.removeAttribute("aria-invalid");
  });

  var mensagens = document.querySelectorAll(".campo-erro");

  mensagens.forEach(function (mensagem) {
    mensagem.textContent = "";
    mensagem.hidden = true;
  });

  var resumo = document.getElementById("mensagem-formulario");
  esconderMensagem(resumo);

  primeiroCampoInvalido = null;
}

// Destaca o campo e exibe a mensagem específica abaixo dele.
function marcarErro(idCampo, idMensagem, texto) {
  var campo = document.getElementById(idCampo);
  var mensagem = document.getElementById(idMensagem);

  campo.classList.add("campo-invalido");
  campo.setAttribute("aria-invalid", "true");

  mensagem.textContent = texto;
  mensagem.hidden = false;

  if (primeiroCampoInvalido === null) {
    primeiroCampoInvalido = campo;
  }
}

// Remove o erro de um campo assim que o usuário começa a corrigi-lo.
function limparErroDoCampo(campo) {
  campo.classList.remove("campo-invalido");
  campo.removeAttribute("aria-invalid");

  var mensagem = document.getElementById(campo.getAttribute("aria-describedby"));

  if (mensagem !== null) {
    mensagem.textContent = "";
    mensagem.hidden = true;
  }
}

/* ==========================================================================
   VALIDAÇÕES
   ========================================================================== */

// Campo de texto obrigatório, com o limite de 55 caracteres das colunas.
function validarTexto(idCampo, idMensagem, mensagemVazio) {
  var valor = document.getElementById(idCampo).value.trim();

  if (valor === "") {
    marcarErro(idCampo, idMensagem, mensagemVazio);
    return false;
  }

  if (valor.length > 55) {
    marcarErro(idCampo, idMensagem, "Use no máximo 55 caracteres.");
    return false;
  }

  return true;
}

// Campo numérico inteiro maior ou igual a zero.
function validarNumero(idCampo, idMensagem) {
  var valor = document.getElementById(idCampo).value.trim();
  var numero = Number(valor);

  if (valor === "" || isNaN(numero) || numero < 0 || numero % 1 !== 0) {
    marcarErro(idCampo, idMensagem, "Informe um número inteiro maior ou igual a zero.");
    return false;
  }

  return true;
}

// Valida o formulário inteiro e retorna true quando todos os campos estão corretos.
function validarFormulario() {
  limparErros();

  var valido = true;

  if (!validarTexto("campo-nome", "erro-nome", "Informe o nome do líder.")) {
    valido = false;
  }

  // Sexo é opcional: só precisa ser M ou F quando algo for selecionado.
  var sexo = document.getElementById("campo-sexo").value;

  if (sexo !== "" && sexo !== "M" && sexo !== "F") {
    marcarErro("campo-sexo", "erro-sexo", "Selecione uma opção válida.");
    valido = false;
  }

  if (!validarTexto("campo-cidade", "erro-cidade", "Informe a cidade do ginásio.")) {
    valido = false;
  }

  if (!validarTexto("campo-insignia", "erro-insignia", "Informe o nome da insígnia.")) {
    valido = false;
  }

  if (!validarNumero("campo-vitorias", "erro-vitorias")) {
    valido = false;
  }

  // Tipo é obrigatório e precisa pertencer à lista dos 18 tipos.
  var tipo = document.getElementById("campo-tipo").value;

  if (tipo === "") {
    marcarErro("campo-tipo", "erro-tipo", "Selecione o tipo do ginásio.");
    valido = false;
  } else if (TIPOS_POKEMON.indexOf(tipo) === -1) {
    marcarErro("campo-tipo", "erro-tipo", "Selecione um tipo válido.");
    valido = false;
  }

  if (!validarNumero("campo-derrotas", "erro-derrotas")) {
    valido = false;
  }

  return valido;
}

// Exibe o resumo dos erros e leva o foco ao primeiro campo inválido.
function exibirResumoDeErros() {
  var resumo = document.getElementById("mensagem-formulario");

  mostrarMensagem(resumo, "aviso", "Verifique os campos destacados antes de continuar.");

  if (primeiroCampoInvalido !== null) {
    primeiroCampoInvalido.focus();
  }
}

/* ==========================================================================
   ENVIO PARA A API
   ========================================================================== */

// Envia os dados já validados para o servidor e exibe o resultado.
function cadastrar() {
    var nome = document.getElementById("campo-nome").value.trim();
    var sexo = document.getElementById("campo-sexo").value;
    var cidade = document.getElementById("campo-cidade").value.trim();
    var insignia = document.getElementById("campo-insignia").value.trim();
    var vitorias = Number(document.getElementById("campo-vitorias").value);
    var tipo = document.getElementById("campo-tipo").value;
    var derrotas = Number(document.getElementById("campo-derrotas").value);

    var dados = {
        nome: nome,
        sexo: sexo === "" ? null : sexo,
        cidade: cidade,
        tipo: tipo,
        insignia: insignia,
        vitorias: vitorias,
        derrotas: derrotas
    };

    var botao = document.getElementById("botao-cadastrar");

    // Bloqueia o botão e exibe o GIF enquanto o servidor responde.
    botao.disabled = true;
    mostrarCarregamento();

    fetch("/dashboard/cadastrar", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(dados)
    })
    .then(function(resposta) {
        return resposta.json().then(function(dadosResposta) {
            if (!resposta.ok) {
                throw new Error(dadosResposta.erro || "Erro ao cadastrar o líder.");
            }

            return dadosResposta;
        });
    })
    .then(function(resultado) {
        var mensagem = document.getElementById("mensagem-formulario");

        mostrarMensagem(mensagem, "sucesso", "Líder cadastrado com sucesso!");

        document.getElementById("form-cadastro-lider").reset();
    })
    .catch(function(erro) {
        var mensagem = document.getElementById("mensagem-formulario");

        mostrarMensagem(mensagem, "erro", erro.message);

        console.error("Erro ao cadastrar líder:", erro);
    })
    .finally(function() {
        // Termina o carregamento e libera um novo envio, com ou sem erro.
        esconderCarregamento();
        botao.disabled = false;
    });
}

/* ==========================================================================
   INICIALIZAÇÃO
   ========================================================================== */

// Liga os eventos de limpeza de erro e de envio do formulário.
function iniciarFormulario() {
  var form = document.getElementById("form-cadastro-lider");
  var campos = form.querySelectorAll("input, select");

  // Ao digitar ou trocar uma opção, o erro daquele campo desaparece.
  campos.forEach(function (campo) {
    campo.addEventListener("input", function () {
      limparErroDoCampo(campo);
    });

    campo.addEventListener("change", function () {
      limparErroDoCampo(campo);
    });
  });

  // O envio só acontece depois da validação local. Se algum campo estiver
  // incorreto, a requisição nem é iniciada e os valores digitados permanecem.
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();

    // Enquanto uma requisição estiver em andamento, novos envios são ignorados.
    if (envioEmAndamento) {
      return;
    }

    if (!validarFormulario()) {
        exibirResumoDeErros();
        return;
    }

    cadastrar();
});
}

document.addEventListener("DOMContentLoaded", iniciarFormulario);
