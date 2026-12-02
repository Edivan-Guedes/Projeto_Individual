/* ==========================================================================
   LEAGUE SCOUT — CARREGAMENTO (REQ-010)
   Controla o indicador com o GIF de Pokémon exibido enquanto um cadastro
   é enviado ao servidor. O visual fica em css/componentes.css.

   Usado pelas três páginas de cadastro:
   - Cadastro de administradores
   - Cadastro de líderes de ginásio
   - Cadastro de Pokémon

   Seções:
   - Controle do envio
   - Exibir e esconder o indicador
   - GIF indisponível
   ========================================================================== */

/* ==========================================================================
   CONTROLE DO ENVIO
   Enquanto for true, um novo envio é ignorado. Isso impede que o mesmo
   formulário seja enviado várias vezes pelo clique repetido no botão.
   ========================================================================== */

var envioEmAndamento = false;

/* ==========================================================================
   EXIBIR E ESCONDER O INDICADOR
   ========================================================================== */

// Mostra o indicador e marca que existe um envio em andamento.
function mostrarCarregamento() {
  var caixa = document.getElementById("carregamento");

  if (caixa === null) {
    return;
  }

  // Se o GIF não carregou, apenas o texto é exibido.
  esconderGifSeIndisponivel(caixa);

  caixa.classList.add("carregamento--ativo");
  envioEmAndamento = true;
}

// Esconde o indicador e libera um novo envio.
function esconderCarregamento() {
  var caixa = document.getElementById("carregamento");

  if (caixa !== null) {
    caixa.classList.remove("carregamento--ativo");
  }

  envioEmAndamento = false;
}

/* ==========================================================================
   GIF INDISPONÍVEL
   O arquivo public/assets/imgs/gifs/loading-pokemon.gif é fornecido pelo
   responsável pelo projeto. Se ele não existir, a imagem é escondida para
   não aparecer o ícone de imagem quebrada; o texto do carregamento continua.
   ========================================================================== */

function esconderGifSeIndisponivel(caixa) {
  var gif = caixa.querySelector(".carregamento__gif");

  if (gif === null) {
    return;
  }

  // complete = true e naturalWidth = 0 significa que o arquivo não carregou.
  if (gif.complete && gif.naturalWidth === 0) {
    gif.hidden = true;
  }
}

// Ao abrir a página, já verifica o GIF: se falhar depois, ele é escondido.
document.addEventListener("DOMContentLoaded", function () {
  var caixa = document.getElementById("carregamento");

  if (caixa === null) {
    return;
  }

  esconderGifSeIndisponivel(caixa);

  var gif = caixa.querySelector(".carregamento__gif");

  if (gif !== null) {
    gif.addEventListener("error", function () {
      gif.hidden = true;
    });
  }
});
