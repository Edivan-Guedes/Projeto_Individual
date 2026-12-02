# REQ-009 — Visualização detalhada dos líderes de ginásio

**Projeto:** League Scout  
**Tipo:** Requisição de implementação de front-end  
**Status:** Aguardando planejamento e aprovação  
**Referência visual:** protótipo de baixa fidelidade enviado na conversa (tela com sidebar, cartão do líder, lista horizontal de Pokémon e botão Excluir).  
**Resolução prioritária:** 1920 × 1080 (desktop-first)

## 1. Objetivo

Criar uma página administrativa para visualizar os dados de **um líder de ginásio selecionado na tabela da Dashboard** e os Pokémon vinculados a ele. A navegação partirá da Dashboard e utilizará o **ID do líder na URL**. A interface também deverá conter uma ação de exclusão do líder, com confirmação explícita de que seus Pokémon serão removidos em cascata, mas **sem executar exclusão real nesta etapa**, porque a implementação do endpoint ficará a cargo do responsável pelo back-end.

O OpenCode deve implementar apenas o front-end, respeitando as instruções do `AGENTS.md` e o padrão de HTML, CSS e JavaScript puro já utilizado no projeto.

## 2. Escopo da REQ

### Incluído
- Nova tela de detalhes do líder, acessada por `detalhes-lider.html?id=<id>`.
- Navegação para essa tela ao clicar em um líder da tabela da Dashboard.
- Sidebar administrativa no padrão aprovado: **Líderes**, **Cadastrar Líderes**, **Cadastrar Pokémon**.
- Título com o nome do líder selecionado.
- Cartão de informações do líder, com sprite local e os campos **nome, sexo, tipo, insígnia, cidade e data de registro**.
- Lista dinâmica dos Pokémon ligados ao líder, em **cartões horizontais**: sprite, nome, nível, tipo primário e tipo secundário (que pode ser `NULL`).
- Mensagem para equipe vazia: **“Este líder ainda não possui Pokémon cadastrados.”**
- Botão **Excluir** no topo, com diálogo de confirmação e aviso sobre exclusão dos Pokémon por `ON DELETE CASCADE`.
- Estados de carregamento, erro de consulta e ID inválido/inexistente, sem dados inventados.
- Preparação de caminhos de sprites locais dos Pokémon, ainda pendentes de inclusão.

### Fora do escopo
- Edição dos dados do líder ou dos Pokémon.
- Exibição de vitórias e derrotas na página de detalhes (esses dados permanecem no banco e na Dashboard).
- Cadastro de Pokémon ou líderes nesta tela.
- Modificações em `src/models`, `src/controllers`, `src/routes`, banco, scripts SQL ou autenticação.
- Inclusão de sprites de Pokémon nesta etapa; o responsável fornecerá os arquivos mais adiante.
- Implementação de endpoints novos, `DELETE` real ou dados simulados.
- Bibliotecas ou frameworks adicionais.

## 3. Arquivos e arquitetura sugeridos

**Criar:**
- `public/dashboard/detalhes-lider.html`
- `public/css/dashboard-detalhes-lider.css`
- `public/js/detalhes-lider.js`

**Alterar de forma estritamente pontual:**
- `public/js/dashboard-liga.js` (ou o arquivo que de fato renderiza a tabela de líderes) para permitir o clique no líder e navegar para `/dashboard/detalhes-lider.html?id=<ID_REAL>`.
- Se indispensável para a navegação, apenas os elementos correspondentes de `public/dashboard/liga-dashboard.html`; preservar KPIs, gráfico, tabela, consultas e comportamentos atuais.

**Reutilizar sem refatorações:**
- `public/css/estilo.css` para tipografia e definições comuns.
- `public/css/dashboard-liga.css` para estrutura administrativa, sidebar e título.
- Estilos das telas administrativas já aprovadas quando fizer sentido, sem alterar seu funcionamento.

Antes de codificar, verificar os nomes e caminhos reais no repositório. Evitar duplicar CSS ou modificar componentes já aprovados sem necessidade.

## 4. Estrutura visual

Manter o arranjo do protótipo de baixa fidelidade:

1. **Sidebar escura** à esquerda, com logo e três links, na mesma ordem e estilo das páginas administrativas existentes. Por se tratar de uma tela pertencente à seção de líderes, o item **Líderes** deve aparecer como ativo, sem adicionar uma quarta opção à sidebar.
2. **Cabeçalho** da área principal com o nome do líder como título e botão vermelho **Excluir** no canto superior direito.
3. **Cartão principal** horizontal em destaque, com sprite do líder à esquerda e informações organizadas de forma legível à direita. Substituir a borda azul representada no wireframe pela identidade visual vermelho/cinza/branco do League Scout.
4. **Lista da equipe** abaixo do cartão principal, com até seis Pokémon por líder, exibidos em cartões horizontais semelhantes ao protótipo.
5. Usar Montserrat e Inter e os tons da Dashboard. Priorizar legibilidade, alinhamento e aproveitamento do espaço em **1920 × 1080**. A lista de seis cartões poderá exigir rolagem vertical normal; **não forçar os seis a caber sem rolagem**.
6. No cartão do líder, apresentar **data de registro** em formato legível. **Não criar seção de vitórias ou derrotas.**
7. Quando `tipo_secundario` for `null`, usar um texto discreto como **“Nenhum”** ou **“—”**, e não mostrar a palavra `null`.

## 5. Identificação do líder e dados reais

A navegação deve usar exclusivamente o `id` real do registro selecionado:

`/dashboard/detalhes-lider.html?id=3`

- Ler o ID com `URLSearchParams` e verificar se é um inteiro positivo.
- Não depender da posição do líder na tabela, nem de IDs fixos, nem do nome como chave de busca.
- A consulta existente **`GET /dashboard/listar`** já fornece uma lista de líderes e pode ser considerada apenas na medida em que seus campos retornados atendam à tela; observar que a implementação conhecida da listagem **não expõe `sexo`**, e que **ainda não existe endpoint de listagem dos Pokémon de um líder**.
- Durante o **modo Plan**, inspecionar os endpoints reais e propor como o front-end se conectará aos endpoints de detalhes/consulta por líder e Pokémon **a serem criados posteriormente pelo responsável**. Não inventar nem implementar rotas do servidor.
- A página **não deve preencher os dados ausentes com exemplos fictícios**. Exibir um estado informativo de dados indisponíveis ou carregamento/erro enquanto os endpoints necessários não existirem.
- Não comprometer a consulta `GET /dashboard/listar`, já usada pela Dashboard, carrossel e cadastro de Pokémon.

## 6. Cartão do líder e sprite

Campos visíveis: **nome, sexo, tipo, insígnia, cidade, data de registro**.

A sprite do líder deve reutilizar os arquivos locais já existentes no projeto. Verificar no repositório o mapeamento atual de imagens por nome, em vez de recriar arquivos, alterar nomes ou assumir que todos os líderes utilizam a mesma extensão. Como referência, o projeto já trabalha com sprites de líderes em `public/assets/imgs/lideres/`, incluindo Roxie.

A ausência de um líder ou um ID incorreto deve resultar em mensagem apropriada e possibilidade de voltar para a Dashboard, sem mostrar informações de outro líder.

## 7. Equipe Pokémon e sprites locais

Cada cartão de Pokémon mostrará:
- Sprite local à esquerda;
- Nome;
- Nível;
- Tipo primário;
- Tipo secundário ou indicação de ausência.

A equipe exibida deverá ser **consultada no banco e filtrada pelo ID do líder**. Não cadastrar Pokémon no JavaScript e não montar uma lista fixa por líder. O limite de **seis Pokémon por líder** já é regra do back-end e não precisa ser reimplementado aqui.

**Diretório previsto de sprites:** `public/assets/imgs/pokemon/`.

**Convenção acordada:** nome do Pokémon convertido diretamente para minúsculas, com extensão `.png`:

```javascript
var caminhoSprite = "/assets/imgs/pokemon/" + pokemon.nome.toLowerCase() + ".png";
```

Os nomes dos arquivos serão fornecidos de acordo com essa convenção; **não criar normalização especial, tabela de equivalências nem validação extra dos nomes das imagens**. Os arquivos ainda serão acrescentados pelo responsável. Não fazer downloads automáticos de sprites nem criar arquivos fictícios. Preservar um espaço visual reservado para a imagem mesmo antes da entrega dos arquivos; não é necessário programar lógica adicional de verificação de existência.

**Sprites previstas conforme os inserts e o acréscimo de Scolipede para Roxie (21 arquivos):**

| Líder de referência | Nomes dos arquivos previstos |
| --- | --- |
| Cheren | `patrat.png`, `lillipup.png` |
| Burgh | `swadloon.png`, `dwebble.png`, `leavanny.png` |
| Elesa | `emolga.png`, `flaaffy.png`, `zebstrika.png` |
| Clay | `krokorok.png`, `sandslash.png`, `excadrill.png` |
| Skyla | `swoobat.png`, `skarmory.png`, `swanna.png` |
| Drayden | `druddigon.png`, `flygon.png`, `haxorus.png` |
| Marlon | `carracosta.png`, `wailord.png`, `jellicent.png` |
| Roxie | `scolipede.png` |

Esta relação serve **somente para preparar os assets**, não para limitar ou simular os resultados das consultas. Roxie pode ou não estar cadastrada no banco no momento dos testes.

## 8. Exclusão do líder

Exibir botão vermelho **Excluir** junto ao cabeçalho.

Ao clicar, abrir confirmação explícita, de preferência um diálogo simples compatível com o projeto:

**“Tem certeza de que deseja excluir este líder? Todos os Pokémon vinculados a ele também serão excluídos. Esta ação não poderá ser desfeita.”**

- **Cancelar:** fecha a confirmação, sem alteração de dados.
- **Confirmar:** a operação definitiva ficará pendente até a criação do endpoint `DELETE` pelo responsável pelo MVC. **Nesta REQ, não disparar uma chamada de exclusão para rota inexistente, não simular exclusão e não mostrar sucesso fictício.** O modo Plan deve propor como conectar o botão futuramente, deixando um ponto de integração simples, claramente identificado, sem bloquear a entrega visual.
- Na integração real futura, redirecionar à Dashboard **somente após confirmação de exclusão pelo servidor**.
- O banco já utiliza `ON DELETE CASCADE` na FK `pokemon.lider_ginasio_id`; não implementar exclusões separadas de Pokémon no front-end.

## 9. Regras para a Dashboard

- Tornar o nome ou a linha do líder na tabela **acessível por clique e teclado**, sem alterar a fonte de dados existente.
- Criar o destino com o `id` real: `/dashboard/detalhes-lider.html?id=${lider.id}`.
- Preservar as funcionalidades já aprovadas: KPIs, gráfico, contagem de Pokémon, sprites, carregamento da lista e links da sidebar.
- Indicar visualmente o elemento clicável sem transformar toda a Dashboard em um layout novo.

## 10. Estados e mensagens

Prever interfaces simples para:
- Carregamento de detalhes;
- ID ausente ou inválido;
- Líder não encontrado;
- Falha de consulta;
- Equipe vazia: **“Este líder ainda não possui Pokémon cadastrados.”**;
- Informações da equipe indisponíveis enquanto a API correspondente ainda não existir.

Não exibir informação fictícia como se viesse do banco. Nenhuma exclusão ou atualização deve acontecer na ausência dos endpoints necessários.

## 11. Critérios de aceitação

- [ ] A tela segue o protótipo e a identidade visual das REQs 005, 007 e 008.
- [ ] A sidebar mantém os três links e destaca Líderes.
- [ ] Clicar em um líder na Dashboard navega à página correta com o **ID real**.
- [ ] Os dados são exibidos apenas quando obtidos da API real, sem mocks.
- [ ] Cartão principal inclui sprite, nome, sexo, tipo, insígnia, cidade e data de registro.
- [ ] Não há exibição de vitórias ou derrotas.
- [ ] Pokémon aparecem em cartões horizontais, com campos previstos, respeitando a relação com o líder.
- [ ] Pokémon sem tipo secundário são exibidos adequadamente.
- [ ] Há mensagem para equipe vazia.
- [ ] Caminhos de sprites utilizam `/assets/imgs/pokemon/<nome-em-minusculas>.png`, sem mapeamento extra.
- [ ] O botão Excluir exige confirmação, avisa sobre `ON DELETE CASCADE`, e não executa remoção fictícia.
- [ ] A página informa corretamente a ausência de API para consultas pendentes, sem inventar endpoints.
- [ ] Dashboard, Home, carrossel, cadastro de líderes e cadastro de Pokémon continuam funcionando.
- [ ] Layout desktop 1920 × 1080 sem rolagem horizontal; 1366 × 768 sem cortes graves.
- [ ] Nenhum arquivo de `src/`, banco ou autenticação foi modificado; nenhum commit automático.

## 12. Instruções para o OpenCode

1. **Primeira execução somente em modo Plan.** Ler `AGENTS.md`, esta REQ, o protótipo e os arquivos reais do projeto; identificar quais endpoints já existem e quais estão pendentes.
2. No planejamento, listar arquivos a criar/modificar, estrutura visual, estratégia para sprites, clique na tabela, comportamento da confirmação, estados da página e testes de regressão.
3. **Não alterar arquivos durante o Plan.** Aguardar aprovação antes do Build.
4. No Build, limitar-se ao front-end e deixar as integrações de consulta e exclusão pendentes com comentários claros; **não modificar `src/**`** e não simular registros/exclusões.
5. Não instalar dependências e não realizar commits automaticamente.

## 13. Integração futura — responsabilidade do desenvolvedor

Após aprovação visual da REQ-009, o desenvolvedor criará no MVC as consultas necessárias para recuperar um líder por ID (incluindo `sexo`) e listar seus Pokémon, bem como a operação de exclusão do líder. A View será conectada a essas rotas posteriormente, e os testes cobrirão líder com e sem equipe, ID inexistente, cancelamento da confirmação e exclusão real com remoção em cascata.
