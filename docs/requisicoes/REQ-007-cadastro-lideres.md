# REQ-007 — Cadastro de Líderes de Ginásio

## 1. Contexto

O **League Scout** é um projeto acadêmico que simula a administração dos líderes de ginásio da região de Unova, com referência a Pokémon Black 2/White 2. Apenas administradores da Liga utilizam as telas administrativas.

A Dashboard do League Scout já existe em `public/dashboard/liga-dashboard.html`, com identidade visual própria, sidebar, KPIs, tabela de líderes e gráfico horizontal. O responsável pelo projeto implementa pessoalmente o backend em Node.js/Express e MySQL, enquanto o OpenCode atua exclusivamente no frontend.

A REQ-007 pretende criar a **tela de cadastro de líderes de ginásio**, seguindo o protótipo de baixa fidelidade fornecido pelo responsável: sidebar escura à esquerda, título no conteúdo principal e formulário central em **duas colunas**. O protótipo deve ser consultado se estiver disponível no repositório; não presumir um caminho de arquivo para ele.

**Referências obrigatórias:** ler o `AGENTS.md`, esta REQ e inspecionar a Dashboard atual para reaproveitar os padrões visuais. Não copiar arquivos legados da AquaTech como base visual.

## 2. Objetivo

Criar a interface de cadastro de líderes de ginásio, com campos alinhados à tabela `lider_ginasio`, preparada para integração futura com o MVC existente e preservando todas as funcionalidades atuais do sistema.

Esta requisição é **somente de front-end**. Não implementar inserção real no banco nem alterar routes, controllers, models, scripts SQL, credenciais ou autenticação.

## 3. Campos do formulário

A tabela atual do MySQL, informada pelo responsável, contém: `id`, `nome`, `sexo`, `cidade`, `tipo`, `insignia`, `data_registro`, `vitorias` e `derrotas`.

| Campo visual | Componente | Regra de interface | Coluna correspondente |
|---|---|---|---|
| Nome | `input type="text"` | Livre; obrigatório; máximo 55 caracteres | `nome` |
| Sexo | `select` | Opções Masculino (`M`) e Feminino (`F`); opcional, pois a coluna aceita `NULL` | `sexo CHAR(1)` |
| Cidade | `input type="text"` | Livre; obrigatório; máximo 55 caracteres | `cidade` |
| Insígnia | `input type="text"` | Livre; obrigatório; máximo 55 caracteres; somente nome, sem imagem | `insignia` |
| Vitórias | `input type="number"` | Inteiro, mínimo 0; valor inicial 0 | `vitorias` |
| Derrotas | `input type="number"` | Inteiro, mínimo 0; valor inicial 0 | `derrotas` |
| Tipo | `select` | Obrigatório; disponibilizar os 18 tipos Pokémon, com textos em português | `tipo` |

Os 18 tipos para o seletor são: Normal, Fogo, Água, Elétrico, Planta, Gelo, Lutador, Veneno, Terra, Voador, Psíquico, Inseto, Pedra, Fantasma, Dragão, Sombrio, Aço e Fada.

A interface deve manter os campos livres conforme definido pelo responsável. **Não limitar as opções a nomes de oito líderes oficiais.** Não criar campo de upload de imagem. Não criar campos visíveis para `id` ou `data_registro`, pois são preenchidos pelo banco. O uso de `sexo` é opcional; não exigir seleção se não for informada.

## 4. Layout e identidade visual

- Reutilizar a linguagem da Dashboard atual: sidebar escura, logo, título com destaque institucional vermelho `#E33535`, superfícies claras, fontes Montserrat e Inter.
- Criar a tela em uma página separada, a ser definida a partir da estrutura real encontrada no repositório. **Não sobrescrever a Dashboard existente.**
- Formulário central em **duas colunas**, fiel à organização geral do protótipo.
- Manter os campos distribuídos de modo legível; alinhar rótulos e inputs, com espaçamento consistente.
- Incluir ações visíveis **Cadastrar** e **Cancelar/Voltar**. O botão de voltar deve apontar apenas para uma rota real existente, após verificação.
- Incluir área discreta para mensagens de erro e sucesso no mesmo padrão visual do League Scout.
- Priorizar a resolução **1920 × 1080**, com medidas suficientes para evitar sobreposições e rolagem horizontal. Responsividade completa para celulares não é obrigatória.
- Reutilizar estilos existentes quando adequado, mas evitar mudanças globais que afetem Dashboard, Home, Login ou Cadastro de administradores.
- Não adicionar bibliotecas nem dependências.

## 5. Regras e validações simples

1. Nome, cidade, insígnia e tipo são obrigatórios.
2. Sexo é opcional, com opções `M` e `F` se preenchido.
3. Vitórias e derrotas aceitam apenas inteiros maiores ou iguais a zero e começam em 0.
4. Respeitar os limites de caracteres das colunas do banco.
5. A tabela possui `UNIQUE` em `nome`: a verificação definitiva de duplicidade ocorrerá no banco/back-end quando integrado.
6. O limite de **oito líderes** é uma regra de negócio; a validação definitiva deve ser feita pelo backend. Nesta etapa, não presumir uma contagem simulada como se fosse real.
7. Não inventar regras de senha, login ou outras validações fora do cadastro de líderes.
8. Evitar criar lógica falsa de sucesso: **não apresentar “Líder cadastrado com sucesso” se nenhum registro foi realmente salvo.** Antes da integração, deixar claro que a funcionalidade de envio depende do MVC, ou apresentar somente validação local dos campos.

A futura integração deverá enviar os campos para um endpoint escolhido e implementado pelo responsável. **Não inventar endpoints, nem chamar uma rota inexistente nesta REQ.**

## 6. Relação com Roxie e com as imagens locais

Roxie é a oitava líder oficial de Pokémon Black 2/White 2 e está reservada para a futura simulação de cadastro. Ela **não deve ser inserida automaticamente** nem incluída por dados simulados nesta etapa. Quando o responsável cadastrar Roxie no MySQL, a Dashboard e o carrossel deverão refletir esse registro por suas APIs existentes, sem novas listas estáticas.

As imagens dos líderes continuarão como assets locais. Esta tela **não terá upload**, nem deverá mover, gerar, renomear ou baixar imagens. O eventual vínculo entre o nome cadastrado e sua imagem será tratado na integração existente ou posteriormente pelo responsável.

## 7. Escopo e restrições

**Dentro do escopo:** prototipação e implementação visual da nova página de cadastro de líderes, componentes de formulário, validações client-side simples e navegação somente quando houver destino real verificado.

**Fora do escopo:** alterações em `src/models`, `src/controllers`, `src/routes`, `app.js`, SQL, `database.js`, autenticação, sessão, CRUD funcional, integração com API, alterações no carrossel da Home, no gráfico ou nas KPIs.

A sidebar atual pode ser usada como referência. **Não criar uma segunda lógica global de navegação sem justificar e obter aprovação.** Preservar alterações manuais existentes.

## 8. Critérios de aceitação

1. Nova tela apresenta sidebar e identidade visual consistentes com a Dashboard do League Scout.
2. Formulário possui os sete campos definidos, organizados em duas colunas.
3. Sexo e tipo são `select`; demais dados são inputs livres ou numéricos, conforme a tabela.
4. Validações de campos obrigatórios e números não negativos funcionam no navegador.
5. O formulário não contém referências à AquaTech, empresas, aquários ou códigos de ativação.
6. Botões e mensagens são claros, sem afirmar cadastro bem-sucedido antes do backend.
7. Nenhuma alteração é feita no MVC, banco ou telas já aprovadas.
8. Em 1920 × 1080 não há rolagem horizontal, cortes indesejados ou sobreposições.
9. A página é preparada para futura inserção da Roxie, mas **não a cadastra nem adiciona registros fictícios**.
10. Código em HTML, CSS e JavaScript puro, simples e compreensível para apresentação acadêmica.

## 9. Pedido ao OpenCode — modo Plan

Leia integralmente `AGENTS.md` e `docs/requisicoes/REQ-007-cadastro-lideres.md`. Inspecione a Dashboard existente do League Scout e, se estiver disponível, o protótipo de baixa fidelidade fornecido pelo responsável.

**Não altere nenhum arquivo. Permaneça no modo Plan.**

Apresente:

1. Caminho exato sugerido para a nova página e arquivos CSS/JS; justifique com base na estrutura real do projeto.
2. Quais arquivos serão criados ou modificados, com atenção à preservação da Dashboard e sidebar.
3. Estrutura HTML da página e organização dos sete campos em duas colunas.
4. Estilos CSS e estratégia de aproveitamento da identidade visual existente.
5. Validações client-side simples, incluindo o tratamento de sexo opcional, vitórias e derrotas.
6. Comportamento dos botões Cadastrar e Cancelar enquanto a API de cadastro ainda não estiver pronta, sem simular sucesso persistido.
7. Estratégia para futura integração com o MVC, **sem implementar o endpoint**.
8. Riscos de layout e testes em 1920 × 1080.
9. Pendências ou dúvidas que realmente impeçam a implementação.

Aguarde aprovação expressa do planejamento antes do modo Build. Não realize commits automaticamente.
