/* ==========================================================================
   LEAGUE SCOUT — DETALHES DO LÍDER (REQ-009)
   Leitura do ID pela URL, carga do líder e da equipe, e exclusão do registro.

   Endpoints usados (todos já existentes no MVC):
   - GET    /dashboard/lider/:id   → dados do líder
   - GET    /dashboard/pokemon/:id  → equipe Pokémon do líder
   - DELETE /dashboard/lider/:id    → exclusão (cascata garantida pela FK)

   Seções:
   - Configuração (sprites, tipos e sexo)
   - Funções auxiliares
   - Estados da página
   - Cartão do líder
   - Consulta do líder
   - Equipe Pokémon
   - Exclusão do líder
   - Inicialização
   ========================================================================== */

// Sprites locais dos líderes. Mesmo mapeamento usado em dashboard-liga.js,
// que continua sendo a referência para a tabela da Dashboard.
var IMAGENS_LIDERES = {
  Cheren: "../assets/imgs/lideres/Cheren_sprite.jpg",
  Burgh: "../assets/imgs/lideres/Burgh_sprite.jpg",
  Elesa: "../assets/imgs/lideres/Elesa_sprite.webp",
  Clay: "../assets/imgs/lideres/Clay_sprite.jpg",
  Skyla: "../assets/imgs/lideres/Skyla_sprite.jpg",
  Drayden: "../assets/imgs/lideres/Drayden_sprite.png",
  Marlon: "../assets/imgs/lideres/Marlon_sprite.png",
  Roxie: "../assets/imgs/lideres/Roxie_sprite.png"
};

// Relaciona o nome do tipo à classe CSS que colore a "pill".
var CLASSES_TIPO = {
  "Normal": "tipo-normal",
  "Fogo": "tipo-fogo",
  "Água": "tipo-agua",
  "Elétrico": "tipo-eletrico",
  "Planta": "tipo-planta",
  "Gelo": "tipo-gelo",
  "Lutador": "tipo-lutador",
  "Veneno": "tipo-veneno",
  "Terra": "tipo-terra",
  "Voador": "tipo-voador",
  "Psíquico": "tipo-psiquico",
  "Inseto": "tipo-inseto",
  "Pedra": "tipo-pedra",
  "Fantasma": "tipo-fantasma",
  "Dragão": "tipo-dragao",
  "Sombrio": "tipo-sombrio",
  "Aço": "tipo-aco",
  "Fada": "tipo-fada"
};

// O formulário de cadastro grava o sexo como "M" ou "F".
var SEXOS = {
  M: "Masculino",
  F: "Feminino"
};

/* ==========================================================================
   FUNÇÕES AUXILIARES
   ========================================================================== */

// Evita que um texto vindo do banco seja interpretado como HTML.
function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Converte a data ISO do banco ("2026-01-05T13:00:00.000Z") em "05/01/2026".
function formatarData(dataISO) {
  if (!dataISO) {
    return "Data não informada";
  }

  var data = String(dataISO).substring(0, 10);
  var partes = data.split("-");

  if (partes.length !== 3) {
    return "Data não informada";
  }

  return partes[2] + "/" + partes[1] + "/" + partes[0];
}

// Devolve a classe CSS do tipo; tipos desconhecidos usam o cinza padrão.
function classeDoTipo(tipo) {
  return CLASSES_TIPO[tipo] || "tipo-normal";
}

// Convenção acordada na REQ-009: nome em minúsculas + .png, sem normalização.
function caminhoSpritePokemon(nome) {
  return "/assets/imgs/pokemon/" + String(nome).toLowerCase() + ".webp";
}

// Lê o ID da URL e aceita apenas inteiros positivos.
function obterIdDaUrl() {
  var parametros = new URLSearchParams(window.location.search);
  var valor = parametros.get("id");

  if (valor === null) {
    return null;
  }

  var texto = valor.trim();

  if (!/^[0-9]+$/.test(texto)) {
    return null;
  }

  var numero = Number(texto);

  if (numero <= 0) {
    return null;
  }

  return numero;
}

/* ==========================================================================
   ESTADOS DA PÁGINA
   ========================================================================== */

function mostrarCarregando() {
  document.getElementById("estado-carregando").hidden = false;
  document.getElementById("estado-erro").hidden = true;
  document.getElementById("conteudo-lider").hidden = true;
  document.getElementById("btn-excluir").hidden = true;
}

// Exibe uma mensagem de erro com o caminho de volta para a Dashboard.
function mostrarErro(mensagem) {
  document.getElementById("estado-carregando").hidden = true;
  document.getElementById("conteudo-lider").hidden = true;
  document.getElementById("btn-excluir").hidden = true;

  document.getElementById("texto-erro").textContent = mensagem;

  // O elemento já contém o botão "Voltar", por isso só a categoria é aplicada.
  mostrarMensagem(document.getElementById("estado-erro"), "erro");
}

// Libera o conteúdo somente depois que os dados reais chegaram.
function mostrarConteudo() {
  document.getElementById("estado-carregando").hidden = true;
  document.getElementById("estado-erro").hidden = true;
  document.getElementById("conteudo-lider").hidden = false;
  document.getElementById("btn-excluir").hidden = false;
}

/* ==========================================================================
   CARTÃO DO LÍDER
   ========================================================================== */

function preencherCartao(lider) {
  // Título da página e do documento com o nome do líder selecionado.
  document.getElementById("titulo-lider").textContent = lider.nome;
  document.title = "League Scout | " + lider.nome;

  document.getElementById("lider-nome").textContent = lider.nome;

  var sexoTexto = "Não informado";

  if (lider.sexo === "M") {
    sexoTexto = "Masculino";
  } else if (lider.sexo === "F") {
    sexoTexto = "Feminino";
  }

  document.getElementById("lider-sexo").textContent = sexoTexto;

  var tipo = document.getElementById("lider-tipo");
  tipo.textContent = lider.tipo;
  tipo.className = "tipo-pill " + classeDoTipo(lider.tipo);

  document.getElementById("lider-insignia").textContent = lider.insignia;
  document.getElementById("lider-cidade").textContent = lider.cidade;
  document.getElementById("lider-data").textContent = formatarData(lider.data_registro);

  preencherSprite(lider);
}

// Sprite do líder com a inicial como fallback, igual ao padrão da Dashboard.
function preencherSprite(lider) {
  var imagem = document.getElementById("lider-sprite");
  var inicial = document.getElementById("lider-inicial");
  var caminho = IMAGENS_LIDERES[lider.nome];

  inicial.textContent = String(lider.nome).charAt(0);

  if (!caminho) {
    imagem.hidden = true;
    return;
  }

  imagem.alt = "Sprite de " + lider.nome;
  imagem.src = caminho;
  imagem.hidden = false;

  imagem.onerror = function () {
    imagem.hidden = true;
  };
}

/* ==========================================================================
   CONSULTA DO LÍDER
   ========================================================================== */


function carregarLider(id) {
  mostrarCarregando();

  fetch("/dashboard/lider/" + id)
    .then(function (resposta) {

      if (resposta.status === 404) {
        mostrarErro(
          "Líder não encontrado. O registro pode ter sido removido ou o endereço está incorreto."
        );
        return null;
      }

      if (!resposta.ok) {
        throw new Error("Erro ao buscar os dados do líder.");
      }

      return resposta.json();
    })
    .then(function (lider) {

      if (lider === null) {
        return;
      }

      preencherCartao(lider);
      mostrarConteudo();
      carregarEquipe(lider.id);
    })
    .catch(function (erro) {
      console.error("Erro ao carregar o líder:", erro);

      mostrarErro(
        "Não foi possível carregar os dados do líder. Verifique a conexão e recarregue a página."
      );
    });
}


/* ==========================================================================
   EQUIPE POKÉMON
   ========================================================================== */


function carregarEquipe(id) {

  fetch("/dashboard/pokemon/" + id)
    .then(function (resposta) {

      if (!resposta.ok) {
        throw new Error("Erro ao consultar a equipe Pokémon.");
      }

      return resposta.json();
    })
    .then(function (pokemons) {

      renderizarEquipe(pokemons);

    })
    .catch(function (erro) {

      console.error("Erro ao carregar equipe:", erro);

      var aviso = document.getElementById("equipe-aviso");
      mostrarMensagem(aviso, "erro", "Não foi possível carregar a equipe Pokémon.");
    });
}


// Monta os cartões horizontais com os dados reais devolvidos pela consulta.
function renderizarEquipe(pokemons) {
  var lista = document.getElementById("equipe-lista");
  var aviso = document.getElementById("equipe-aviso");

  lista.innerHTML = "";

  if (!Array.isArray(pokemons) || pokemons.length === 0) {
    mostrarMensagem(aviso, "aviso", "Este líder ainda não possui Pokémon cadastrados.");
    return;
  }

  esconderMensagem(aviso);

  lista.innerHTML = pokemons.map(montarCartaoPokemon).join("");
}

// Cartão de um Pokémon: sprite local, nome, nível e os dois tipos.
function montarCartaoPokemon(pokemon) {
  var tipoPrimario = pokemon.tipo_primario
    ? '<span class="tipo-pill ' + classeDoTipo(pokemon.tipo_primario) + '">' +
    escaparHtml(pokemon.tipo_primario) + "</span>"
    : '<span class="valor-indisponivel">—</span>';

  // Tipo secundário é opcional no banco: NULL vira um texto discreto.
  var tipoSecundario = pokemon.tipo_secundario
    ? '<span class="tipo-pill ' + classeDoTipo(pokemon.tipo_secundario) + '">' +
    escaparHtml(pokemon.tipo_secundario) + "</span>"
    : '<span class="valor-indisponivel">Nenhum</span>';

  return (
    '<article class="pokemon-cartao">' +
    '<div class="pokemon-foto">' +
    '<img class="pokemon-sprite" src="' + caminhoSpritePokemon(pokemon.nome) + '"' +
    ' alt="Sprite de ' + escaparHtml(pokemon.nome) + '" loading="lazy">' +
    "</div>" +
    '<dl class="pokemon-dados">' +
    '<div class="pokemon-dado"><dt>Nome</dt><dd>' +
    escaparHtml(pokemon.nome) + "</dd></div>" +
    '<div class="pokemon-dado"><dt>Nível</dt><dd>' +
    escaparHtml(pokemon.nivel) + "</dd></div>" +
    '<div class="pokemon-dado"><dt>Tipo Primário</dt><dd>' +
    tipoPrimario + "</dd></div>" +
    '<div class="pokemon-dado"><dt>Tipo Secundário</dt><dd>' +
    tipoSecundario + "</dd></div>" +
    "</dl>" +
    "</article>"
  );
}

/* ==========================================================================
   EXCLUSÃO DO LÍDER
   ========================================================================== */

function abrirConfirmacao() {
  document.getElementById("dialogo-exclusao").showModal();
}

function fecharConfirmacao() {
  document.getElementById("dialogo-exclusao").close();
}


function confirmarExclusao() {
  var id = new URLSearchParams(window.location.search).get("id");

  var botaoConfirmar = document.getElementById("btn-confirmar-exclusao");

  // Impede múltiplos cliques durante a exclusão
  botaoConfirmar.disabled = true;

  fetch("/dashboard/lider/" + id, {
    method: "DELETE"
  })
    .then(function (resposta) {
      return resposta.json().then(function (dados) {

        if (!resposta.ok) {
          throw new Error(
            dados.erro || "Erro ao excluir o líder."
          );
        }

        return dados;
      });
    })
    .then(function (resultado) {
      console.log(resultado.mensagem);

      fecharConfirmacao();

      // Retorna à Dashboard após a exclusão
      window.location.href = "/dashboard/liga-dashboard.html";
    })
    .catch(function (erro) {
      console.error("Erro ao excluir líder:", erro);

      fecharConfirmacao();

      var aviso = document.getElementById("aviso-acao");
      mostrarMensagem(aviso, "erro", erro.message);
    })
    .finally(function () {
      botaoConfirmar.disabled = false;
    });
}

/* ==========================================================================
   INICIALIZAÇÃO
   ========================================================================== */

function iniciarPagina() {
  document.getElementById("btn-excluir").addEventListener("click", abrirConfirmacao);
  document.getElementById("btn-cancelar-exclusao").addEventListener("click", fecharConfirmacao);
  document.getElementById("btn-confirmar-exclusao").addEventListener("click", confirmarExclusao);

  var id = obterIdDaUrl();

  // ID ausente ou fora do padrão: nenhuma consulta é disparada.
  if (id === null) {
    mostrarErro(
      "Nenhum líder válido foi selecionado. Volte à Dashboard e escolha um líder na tabela."
    );
    return;
  }

  carregarLider(id);
}

document.addEventListener("DOMContentLoaded", iniciarPagina);
