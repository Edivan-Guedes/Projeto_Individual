/* ==========================================================================
   LEAGUE SCOUT — MENSAGENS PADRONIZADAS (REQ-010)
   Componente único usado pelas telas para exibir mensagens de sucesso,
   erro e aviso. O visual fica em css/componentes.css; aqui ficam apenas
   as funções que mostram, trocam a categoria e escondem a mensagem.

   Seções:
   - Categorias
   - Exibir mensagem
   - Esconder mensagem
   ========================================================================== */

/* ==========================================================================
   CATEGORIAS
   Cada categoria da REQ-010 corresponde a uma classe CSS.
   ========================================================================== */

var CLASSES_MENSAGEM = {
  sucesso: "mensagem--sucesso",
  erro: "mensagem--erro",
  aviso: "mensagem--aviso"
};

/* ==========================================================================
   EXIBIR MENSAGEM
   ========================================================================== */

// Mostra a mensagem na categoria escolhida ("sucesso", "erro" ou "aviso").
// O texto é opcional: em mensagens que já possuem conteúdo próprio, como o
// erro da página de detalhes do líder (que tem o botão "Voltar"), apenas a
// categoria e a visibilidade são alteradas.
function mostrarMensagem(elemento, categoria, texto) {
  if (elemento === null) {
    return;
  }

  // Remove a categoria anterior para nunca acumular classes.
  elemento.classList.remove("mensagem--sucesso", "mensagem--erro", "mensagem--aviso");

  // Garante a classe base, caso o elemento ainda não a tenha no HTML.
  elemento.classList.add("mensagem");

  // Categoria desconhecida cai no aviso, que é a mais neutra das três.
  elemento.classList.add(CLASSES_MENSAGEM[categoria] || CLASSES_MENSAGEM.aviso);

  if (typeof texto === "string") {
    elemento.textContent = texto;
  }

  elemento.hidden = false;
}

/* ==========================================================================
   ESCONDER MENSAGEM
   ========================================================================== */

// Esconde a mensagem e limpa o texto. Usar apenas em mensagens que contêm
// somente texto, pois o conteúdo é apagado.
function esconderMensagem(elemento) {
  if (elemento === null) {
    return;
  }

  elemento.hidden = true;
  elemento.textContent = "";
}
