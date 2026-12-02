/* ==========================================================================
   LEAGUE SCOUT — CADASTRO DE POKÉMON (REQ-008)
   Carga dos líderes, validações do formulário, envio para a API e mensagens.

   O formulário só é liberado depois que o GET /dashboard/listar responde.
   Se não houver líderes ou a consulta falhar, o envio continua bloqueado
   e o usuário recebe uma orientação abaixo do campo.

   Seções:
   - Constantes
   - Mensagens
   - Validações
   - Líderes (GET /dashboard/listar)
   - Envio para a API (POST /dashboard/cadastrar-pokemon)
   - Inicialização
   ========================================================================== */

// Os 18 tipos disponíveis nos seletores, na mesma nomenclatura da REQ-007.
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

// Campo de texto obrigatório, com o limite de 55 caracteres da coluna.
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

// Nível deve ser um número inteiro entre 1 e 100.
function validarNivel(idCampo, idMensagem) {
  var valor = document.getElementById(idCampo).value.trim();
  var numero = Number(valor);

  if (valor === "" || isNaN(numero) || numero < 1 || numero > 100 || numero % 1 !== 0) {
    marcarErro(idCampo, idMensagem, "Informe um nível inteiro entre 1 e 100.");
    return false;
  }

  return true;
}

// Verifica se o valor selecionado pertence à lista dos 18 tipos.
function tipoValido(valor) {
  return TIPOS_POKEMON.indexOf(valor) !== -1;
}

// Valida o formulário inteiro e retorna true quando todos os campos estão corretos.
function validarFormulario() {
  limparErros();

  var valido = true;

  if (!validarTexto("campo-nome", "erro-nome", "Informe o nome do Pokémon.")) {
    valido = false;
  }

  if (!validarNivel("campo-nivel", "erro-nivel")) {
    valido = false;
  }

  // Tipo primário é obrigatório.
  var tipoPrimario = document.getElementById("campo-tipo-primario").value;

  if (tipoPrimario === "") {
    marcarErro("campo-tipo-primario", "erro-tipo-primario", "Selecione o tipo primário.");
    valido = false;
  } else if (!tipoValido(tipoPrimario)) {
    marcarErro("campo-tipo-primario", "erro-tipo-primario", "Selecione um tipo válido.");
    valido = false;
  }

  // Tipo secundário é opcional: só precisa ser válido quando preenchido.
  var tipoSecundario = document.getElementById("campo-tipo-secundario").value;

  if (tipoSecundario !== "" && !tipoValido(tipoSecundario)) {
    marcarErro("campo-tipo-secundario", "erro-tipo-secundario", "Selecione um tipo válido.");
    valido = false;
  }

  // Líder é obrigatório e depende do carregamento da API.
  var selectLider = document.getElementById("campo-lider");

  if (selectLider.disabled) {
    marcarErro("campo-lider", "erro-lider", "Nenhum líder disponível para seleção.");
    valido = false;
  } else if (selectLider.value === "") {
    marcarErro("campo-lider", "erro-lider", "Selecione um líder.");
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
   LÍDERES (GET /dashboard/listar)
   ========================================================================== */

// Preenche o select com os líderes reais do banco: nome visível, id como valor.
function carregarLideres() {
  var select = document.getElementById("campo-lider");
  var dica = document.getElementById("dica-lider");
  var botao = document.getElementById("botao-cadastrar");

  // Enquanto a consulta acontece, o cadastro fica bloqueado.
  select.disabled = true;
  botao.disabled = true;
  select.innerHTML = '<option value="">Carregando líderes...</option>';
  dica.textContent = "Carregando líderes...";
  dica.hidden = false;

  fetch("/dashboard/listar")
    .then(function (resposta) {
      if (!resposta.ok) {
        throw new Error("Erro ao consultar os líderes");
      }

      return resposta.json();
    })
    .then(function (lideres) {
      // Lista vazia: mantém o cadastro bloqueado e orienta o administrador.
      if (!Array.isArray(lideres) || lideres.length === 0) {
        select.innerHTML = '<option value="">Nenhum líder cadastrado</option>';
        dica.textContent =
          "Nenhum líder cadastrado. Cadastre um líder antes de registrar um Pokémon.";
        return;
      }

      select.innerHTML = '<option value="">Selecione um líder</option>';

      lideres.forEach(function (lider) {
        var opcao = document.createElement("option");

        opcao.value = lider.id;
        opcao.textContent = lider.nome;

        select.appendChild(opcao);
      });

      select.disabled = false;
      botao.disabled = false;
      dica.textContent = "";
      dica.hidden = true;
    })
    .catch(function (erro) {
      // Falha na consulta: o cadastro continua bloqueado.
      select.innerHTML = '<option value="">Não foi possível carregar os líderes</option>';
      dica.textContent =
        "Não foi possível carregar os líderes. Recarregue a página e tente novamente.";
      dica.hidden = false;
      console.error("Erro ao carregar líderes:", erro);
    });
}

/* ==========================================================================
   ENVIO PARA A API (POST /dashboard/cadastrar-pokemon)
   ========================================================================== */

// Lê os campos já validados do formulário e monta o objeto enviado à API.
function coletarDados() {
  var tipoSecundario = document.getElementById("campo-tipo-secundario").value;

  return {
    nome: document.getElementById("campo-nome").value.trim(),
    nivel: Number(document.getElementById("campo-nivel").value),
    tipo_primario: document.getElementById("campo-tipo-primario").value,
    tipo_secundario: tipoSecundario === "" ? null : tipoSecundario,
    lider_ginasio_id: Number(document.getElementById("campo-lider").value)
  };
}


// Envia o Pokémon para o servidor e exibe o resultado.
function cadastrarPokemon() {

  var dados = coletarDados();
  var mensagem = document.getElementById("mensagem-formulario");
  var botao = document.getElementById("botao-cadastrar");

  // Bloqueia o botão e exibe o GIF enquanto o servidor responde.
  botao.disabled = true;
  mostrarCarregamento();

  fetch("/dashboard/cadastrar-pokemon", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(dados)
  })
    .then(function (resposta) {
      return resposta.json().then(function (dadosResposta) {

        if (!resposta.ok) {
          throw new Error(
            dadosResposta.erro || "Erro ao cadastrar Pokémon."
          );
        }

        return dadosResposta;
      });
    })
    .then(function (resultado) {

      mostrarMensagem(mensagem, "sucesso", "Pokémon cadastrado com sucesso!");

      document.getElementById("form-cadastro-pokemon").reset();
    })
    .catch(function (erro) {

      mostrarMensagem(mensagem, "erro", erro.message);

      console.error("Erro ao cadastrar Pokémon:", erro);
    })
    .finally(function () {

      // Termina o carregamento e libera um novo envio, com ou sem erro.
      esconderCarregamento();
      botao.disabled = false;
    });
}


/* ==========================================================================
   INICIALIZAÇÃO
   ========================================================================== */

// Liga os eventos do formulário e inicia a carga dos líderes.
function iniciarFormulario() {
  var form = document.getElementById("form-cadastro-pokemon");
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

  carregarLideres();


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

    cadastrarPokemon();
  });

}

document.addEventListener("DOMContentLoaded", iniciarFormulario);
