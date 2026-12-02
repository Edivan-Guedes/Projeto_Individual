# REQ-010 — Refatoração, Padronização e Refinamento Final

**Projeto:** League Scout  
**Categoria:** Manutenção, organização de código e melhorias de interface  
**Prioridade:** Alta  
**Estado:** Aguardando validação  
**Responsável pela implementação:** OpenCode, mediante aprovação do planejamento

---

## 1. Contextualização

O League Scout é uma aplicação web acadêmica dedicada à administração dos líderes de ginásio e de suas equipes Pokémon da região de Unova.

O projeto utiliza HTML, CSS e JavaScript no front-end, Node.js com Express no back-end e MySQL para persistência dos dados.

A aplicação foi desenvolvida a partir de uma estrutura inicial baseada no projeto AquaTech (Web Data Viz), recebendo adaptações e novas funcionalidades ao longo do desenvolvimento.

As principais telas administrativas já estão implementadas e integradas ao banco de dados:

- Dashboard administrativa.
- Cadastro de líderes de ginásio.
- Cadastro de Pokémon.
- Visualização detalhada dos líderes e suas equipes.
- Exclusão de líderes e exclusão em cascata de seus Pokémon.

Esta requisição tem como objetivo preparar o código e a interface para a apresentação final do projeto, preservando o funcionamento de todas as funcionalidades existentes.

## 2. Objetivos

A implementação deverá atender a quatro objetivos principais:

1. Identificar e remover código legado que não é mais utilizado.
2. Organizar e comentar as principais seções do código.
3. Padronizar as mensagens de aviso, erro e sucesso.
4. Implementar um indicador de carregamento utilizando um GIF de Pokémon fornecido pelo responsável pelo projeto.

As alterações deverão priorizar simplicidade, legibilidade, reutilização e consistência visual.

## 3. Remoção de código legado

### 3.1. Levantamento

Analisar a estrutura atual do repositório para identificar arquivos e trechos herdados da AquaTech que não fazem mais parte das funcionalidades do League Scout.

Observar principalmente:

- Referências visuais ou textuais à AquaTech.
- Funções JavaScript não utilizadas.
- Estilos CSS obsoletos.
- Elementos HTML sem utilização.
- Arquivos e recursos que não possuem mais dependências.
- Comentários antigos referentes à aplicação original.
- Dados simulados que não sejam mais necessários.

### 3.2. Restrições

Antes de remover qualquer arquivo ou trecho, verificar se ele é utilizado por outra parte da aplicação.

**Não excluir automaticamente arquivos apenas por possuírem nomes ou estruturas originados da AquaTech.**

O projeto ainda poderá depender de componentes e configurações da estrutura Web Data Viz, como arquivos responsáveis pela conexão com o banco, inicialização do Express e organização das rotas.

Esses componentes deverão ser preservados caso continuem necessários.

Alterações que possam afetar o funcionamento do sistema devem ser apresentadas no planejamento antes da implementação.

Não instalar dependências, substituir tecnologias ou realizar migrações de arquitetura.

## 4. Organização e comentários do código

Adicionar comentários explicativos às principais seções dos arquivos HTML, CSS e JavaScript do League Scout.

### 4.1. HTML

Identificar as seções estruturais das páginas, como:

- Cabeçalho e navegação.
- Conteúdo principal.
- Formulários.
- Cards e tabelas.
- Gráficos.
- Rodapé.
- Diálogos de confirmação.

Exemplo:

```html
<!-- Formulário de cadastro de Pokémon -->
<section class="cadastro-pokemon">
    ...
</section>
```

### 4.2. CSS

Organizar as regras em blocos identificáveis, agrupando estilos relacionados.

Exemplo:

```css
/* ==============================
   SIDEBAR ADMINISTRATIVA
============================== */

/* ==============================
   FORMULÁRIOS E BOTÕES
============================== */
```

Não alterar estilos aprovados apenas para reorganizar sua aparência.

### 4.3. JavaScript

Comentar as responsabilidades das funções e os principais fluxos de execução.

Priorizar explicações sobre:

- Requisições `fetch()`.
- Manipulação do DOM.
- Validações.
- Comunicação com a API.
- Renderização de dados.
- Eventos de navegação.
- Tratamento de erros.

Os comentários deverão estar em português e utilizar linguagem simples, adequada a um projeto acadêmico de primeiro semestre.

**Não comentar cada linha individualmente.** O objetivo é facilitar a compreensão, evitando comentários redundantes ou excessivos.

### 4.4. MVC

Não reescrever o Model, Controller ou Routes.

Caso existam comentários desatualizados nessas camadas, identificá-los no planejamento. Alterações exclusivamente documentais poderão ser propostas, mas deverão ser aprovadas separadamente pelo responsável pelo projeto.

## 5. Padronização das mensagens

Atualmente, a aplicação possui mensagens com diferentes estilos visuais, incluindo componentes herdados da AquaTech e mensagens criadas ao longo das requisições anteriores.

A implementação deverá estabelecer um padrão visual próprio do League Scout.

### 5.1. Categorias

O sistema deverá diferenciar três categorias principais:

**Sucesso**

Utilizada quando uma operação for concluída e confirmada pelo servidor.

Exemplos:
- Líder cadastrado com sucesso.
- Pokémon cadastrado com sucesso.

**Erro**

Utilizada quando ocorrer uma falha ou uma operação não puder ser concluída.

Exemplos:
- Erro ao conectar com o servidor.
- Limite de oito líderes atingido.
- Líder já cadastrado.
- Limite de seis Pokémon por líder atingido.

**Aviso**

Utilizada para orientar o usuário ou informar uma condição que exige atenção.

Exemplos:
- Preencha os campos obrigatórios.
- Selecione um líder.
- Este líder ainda não possui Pokémon cadastrados.

### 5.2. Identidade visual

As mensagens deverão seguir a identidade do League Scout:

- Montserrat para títulos, quando necessário.
- Inter para mensagens e descrições.
- Vermelho `#E33535` como cor principal da identidade.
- Cores auxiliares para indicar sucesso, erro e informação.
- Bordas arredondadas, espaçamento consistente e ícones simples, quando apropriado.

Criar um padrão reutilizável de CSS e JavaScript, evitando implementar vários sistemas de notificação diferentes.

### 5.3. Comportamento

As mensagens deverão:

- Aparecer somente quando necessário.
- Exibir textos claros e em português.
- Preservar mensagens específicas devolvidas pela API.
- Evitar notificações duplicadas.
- Não informar sucesso antes da confirmação do servidor.
- Manter visíveis os erros que exigem correção pelo usuário.
- Não interferir no preenchimento dos formulários.

As mensagens de validação dos campos poderão continuar abaixo de seus respectivos inputs, mas deverão seguir a mesma identidade visual.

A confirmação de exclusão continuará utilizando o elemento `<dialog>` já implementado, sem substituição por outro sistema.

## 6. GIF de carregamento de Pokémon

Implementar um indicador visual de carregamento utilizando um GIF animado de Pokémon.

O arquivo será fornecido posteriormente pelo responsável pelo projeto.

### 6.1. Arquivo

Caminho sugerido:

`public/assets/gifs/loading-pokemon.gif`

Não gerar, baixar ou substituir o GIF por outra imagem sem autorização.

A implementação deverá considerar a disponibilidade do arquivo fornecido e evitar referências quebradas durante os testes.

### 6.2. Aplicação

Implementar o indicador durante as operações de cadastro que enviam dados ao servidor:

- Cadastro de administradores.
- Cadastro de líderes de ginásio.
- Cadastro de Pokémon.

Reutilizar o mesmo padrão de carregamento nas três páginas.

### 6.3. Funcionamento esperado

Ao enviar um formulário válido:

1. Desabilitar temporariamente o botão de envio.
2. Exibir o GIF de carregamento.
3. Manter a animação visível enquanto a requisição estiver em andamento.
4. Aguardar a resposta da API.
5. Ocultar o GIF após a conclusão ou falha.
6. Reabilitar o botão.
7. Exibir a mensagem padronizada correspondente ao resultado.

O indicador não deverá aparecer quando o formulário apresentar erros de validação local.

O carregamento não poderá provocar múltiplos envios, limpar dados antecipadamente ou interferir nas requisições existentes.

### 6.4. Estilização

O GIF deverá ser exibido em dimensões discretas, sem ocupar grande parte da página.

A aparência deverá combinar com os formulários já aprovados, preservando seus alinhamentos e dimensões.

## 7. Preservação das funcionalidades existentes

As alterações deverão preservar:

- Cadastro e autenticação de administradores.
- Navbar unificada.
- Carrossel de líderes da Home.
- Footer interativo.
- Dashboard e suas KPIs.
- Gráfico de vitórias e derrotas.
- Cadastro de líderes.
- Cadastro de Pokémon.
- Limites de oito líderes e seis Pokémon por líder.
- Consulta individual dos líderes.
- Consulta de equipes Pokémon.
- Exclusão de líderes com `ON DELETE CASCADE`.
- Comunicação entre o front-end e a API.
- Integração com o MySQL.

Não modificar regras de negócio, contratos de API, consultas SQL ou estrutura do banco de dados nesta requisição.

## 8. Diretrizes de implementação

- Utilizar HTML, CSS e JavaScript puro.
- Não instalar novas bibliotecas.
- Preservar a organização de diretórios existente.
- Reutilizar estilos já aprovados sempre que possível.
- Não introduzir padrões avançados desnecessários.
- Não modificar arquivos sem relação com os objetivos desta requisição.
- Priorizar a resolução de 1920 × 1080.
- Manter cuidados básicos para evitar cortes e sobreposições em resoluções menores.
- Preservar os arquivos de imagens locais.
- Não realizar commits automaticamente.

A implementação deverá acontecer de forma incremental, permitindo identificar e corrigir possíveis regressões.

## 9. Estratégia de desenvolvimento

A requisição deverá ser executada em etapas.

**Etapa 1 — Análise e planejamento**

O OpenCode deverá identificar o código legado, os sistemas de mensagens existentes e os pontos em que o GIF será utilizado.

Apresentar uma relação dos arquivos que pretende criar, modificar ou remover, justificando cada alteração.

Nenhum arquivo deverá ser modificado durante esta etapa.

**Etapa 2 — Limpeza e documentação**

Após aprovação, remover somente código comprovadamente obsoleto e organizar os comentários.

**Etapa 3 — Padronização de mensagens**

Implementar o padrão aprovado, preservando as validações e os retornos da API.

**Etapa 4 — Carregamento**

Integrar o GIF fornecido aos formulários selecionados.

**Etapa 5 — Testes**

Validar as alterações e corrigir eventuais regressões.

## 10. Critérios de aceitação

A requisição será considerada concluída quando:

- O código legado identificado e aprovado para remoção tiver sido eliminado.
- Os arquivos relevantes apresentarem comentários claros e consistentes.
- As mensagens de sucesso, erro e aviso utilizarem uma identidade visual padronizada.
- Os formulários exibirem corretamente o GIF durante as requisições.
- Os botões de cadastro impedirem múltiplos envios durante o carregamento.
- Todas as funcionalidades anteriormente aprovadas continuarem funcionando.
- Nenhum arquivo necessário tiver sido removido.
- Nenhuma dependência nova tiver sido instalada.
- Nenhuma modificação não autorizada tiver sido realizada no MVC ou no banco.
- Os testes de regressão forem concluídos sem falhas.

## 11. Entregáveis

Ao final do planejamento, apresentar:

1. Inventário dos arquivos e trechos legados.
2. Relação das mensagens existentes e proposta de padronização.
3. Proposta visual e técnica do componente de aviso.
4. Estratégia de implementação do GIF.
5. Lista de arquivos que serão criados, modificados ou excluídos.
6. Riscos e medidas para preservar as funcionalidades existentes.
7. Ordem de implementação e plano de testes.

A execução do Build dependerá de aprovação explícita do planejamento.

**Estado da REQ-010: aguardando revisão e aprovação do responsável pelo projeto.**# REQ-010 — Refatoração, Padronização e Refinamento Final

**Projeto:** League Scout  
**Categoria:** Manutenção, organização de código e melhorias de interface  
**Prioridade:** Alta  
**Estado:** Aguardando validação  
**Responsável pela implementação:** OpenCode, mediante aprovação do planejamento

---

## 1. Contextualização

O League Scout é uma aplicação web acadêmica dedicada à administração dos líderes de ginásio e de suas equipes Pokémon da região de Unova.

O projeto utiliza HTML, CSS e JavaScript no front-end, Node.js com Express no back-end e MySQL para persistência dos dados.

A aplicação foi desenvolvida a partir de uma estrutura inicial baseada no projeto AquaTech (Web Data Viz), recebendo adaptações e novas funcionalidades ao longo do desenvolvimento.

As principais telas administrativas já estão implementadas e integradas ao banco de dados:

- Dashboard administrativa.
- Cadastro de líderes de ginásio.
- Cadastro de Pokémon.
- Visualização detalhada dos líderes e suas equipes.
- Exclusão de líderes e exclusão em cascata de seus Pokémon.

Esta requisição tem como objetivo preparar o código e a interface para a apresentação final do projeto, preservando o funcionamento de todas as funcionalidades existentes.

## 2. Objetivos

A implementação deverá atender a quatro objetivos principais:

1. Identificar e remover código legado que não é mais utilizado.
2. Organizar e comentar as principais seções do código.
3. Padronizar as mensagens de aviso, erro e sucesso.
4. Implementar um indicador de carregamento utilizando um GIF de Pokémon fornecido pelo responsável pelo projeto.

As alterações deverão priorizar simplicidade, legibilidade, reutilização e consistência visual.

## 3. Remoção de código legado

### 3.1. Levantamento

Analisar a estrutura atual do repositório para identificar arquivos e trechos herdados da AquaTech que não fazem mais parte das funcionalidades do League Scout.

Observar principalmente:

- Referências visuais ou textuais à AquaTech.
- Funções JavaScript não utilizadas.
- Estilos CSS obsoletos.
- Elementos HTML sem utilização.
- Arquivos e recursos que não possuem mais dependências.
- Comentários antigos referentes à aplicação original.
- Dados simulados que não sejam mais necessários.

### 3.2. Restrições

Antes de remover qualquer arquivo ou trecho, verificar se ele é utilizado por outra parte da aplicação.

**Não excluir automaticamente arquivos apenas por possuírem nomes ou estruturas originados da AquaTech.**

O projeto ainda poderá depender de componentes e configurações da estrutura Web Data Viz, como arquivos responsáveis pela conexão com o banco, inicialização do Express e organização das rotas.

Esses componentes deverão ser preservados caso continuem necessários.

Alterações que possam afetar o funcionamento do sistema devem ser apresentadas no planejamento antes da implementação.

Não instalar dependências, substituir tecnologias ou realizar migrações de arquitetura.

## 4. Organização e comentários do código

Adicionar comentários explicativos às principais seções dos arquivos HTML, CSS e JavaScript do League Scout.

### 4.1. HTML

Identificar as seções estruturais das páginas, como:

- Cabeçalho e navegação.
- Conteúdo principal.
- Formulários.
- Cards e tabelas.
- Gráficos.
- Rodapé.
- Diálogos de confirmação.

Exemplo:

```html
<!-- Formulário de cadastro de Pokémon -->
<section class="cadastro-pokemon">
    ...
</section>
```

### 4.2. CSS

Organizar as regras em blocos identificáveis, agrupando estilos relacionados.

Exemplo:

```css
/* ==============================
   SIDEBAR ADMINISTRATIVA
============================== */

/* ==============================
   FORMULÁRIOS E BOTÕES
============================== */
```

Não alterar estilos aprovados apenas para reorganizar sua aparência.

### 4.3. JavaScript

Comentar as responsabilidades das funções e os principais fluxos de execução.

Priorizar explicações sobre:

- Requisições `fetch()`.
- Manipulação do DOM.
- Validações.
- Comunicação com a API.
- Renderização de dados.
- Eventos de navegação.
- Tratamento de erros.

Os comentários deverão estar em português e utilizar linguagem simples, adequada a um projeto acadêmico de primeiro semestre.

**Não comentar cada linha individualmente.** O objetivo é facilitar a compreensão, evitando comentários redundantes ou excessivos.

### 4.4. MVC

Não reescrever o Model, Controller ou Routes.

Caso existam comentários desatualizados nessas camadas, identificá-los no planejamento. Alterações exclusivamente documentais poderão ser propostas, mas deverão ser aprovadas separadamente pelo responsável pelo projeto.

## 5. Padronização das mensagens

Atualmente, a aplicação possui mensagens com diferentes estilos visuais, incluindo componentes herdados da AquaTech e mensagens criadas ao longo das requisições anteriores.

A implementação deverá estabelecer um padrão visual próprio do League Scout.

### 5.1. Categorias

O sistema deverá diferenciar três categorias principais:

**Sucesso**

Utilizada quando uma operação for concluída e confirmada pelo servidor.

Exemplos:
- Líder cadastrado com sucesso.
- Pokémon cadastrado com sucesso.

**Erro**

Utilizada quando ocorrer uma falha ou uma operação não puder ser concluída.

Exemplos:
- Erro ao conectar com o servidor.
- Limite de oito líderes atingido.
- Líder já cadastrado.
- Limite de seis Pokémon por líder atingido.

**Aviso**

Utilizada para orientar o usuário ou informar uma condição que exige atenção.

Exemplos:
- Preencha os campos obrigatórios.
- Selecione um líder.
- Este líder ainda não possui Pokémon cadastrados.

### 5.2. Identidade visual

As mensagens deverão seguir a identidade do League Scout:

- Montserrat para títulos, quando necessário.
- Inter para mensagens e descrições.
- Vermelho `#E33535` como cor principal da identidade.
- Cores auxiliares para indicar sucesso, erro e informação.
- Bordas arredondadas, espaçamento consistente e ícones simples, quando apropriado.

Criar um padrão reutilizável de CSS e JavaScript, evitando implementar vários sistemas de notificação diferentes.

### 5.3. Comportamento

As mensagens deverão:

- Aparecer somente quando necessário.
- Exibir textos claros e em português.
- Preservar mensagens específicas devolvidas pela API.
- Evitar notificações duplicadas.
- Não informar sucesso antes da confirmação do servidor.
- Manter visíveis os erros que exigem correção pelo usuário.
- Não interferir no preenchimento dos formulários.

As mensagens de validação dos campos poderão continuar abaixo de seus respectivos inputs, mas deverão seguir a mesma identidade visual.

A confirmação de exclusão continuará utilizando o elemento `<dialog>` já implementado, sem substituição por outro sistema.

## 6. GIF de carregamento de Pokémon

Implementar um indicador visual de carregamento utilizando um GIF animado de Pokémon.

O arquivo será fornecido posteriormente pelo responsável pelo projeto.

### 6.1. Arquivo

Caminho sugerido:

`public/assets/gifs/loading-pokemon.gif`

Não gerar, baixar ou substituir o GIF por outra imagem sem autorização.

A implementação deverá considerar a disponibilidade do arquivo fornecido e evitar referências quebradas durante os testes.

### 6.2. Aplicação

Implementar o indicador durante as operações de cadastro que enviam dados ao servidor:

- Cadastro de administradores.
- Cadastro de líderes de ginásio.
- Cadastro de Pokémon.

Reutilizar o mesmo padrão de carregamento nas três páginas.

### 6.3. Funcionamento esperado

Ao enviar um formulário válido:

1. Desabilitar temporariamente o botão de envio.
2. Exibir o GIF de carregamento.
3. Manter a animação visível enquanto a requisição estiver em andamento.
4. Aguardar a resposta da API.
5. Ocultar o GIF após a conclusão ou falha.
6. Reabilitar o botão.
7. Exibir a mensagem padronizada correspondente ao resultado.

O indicador não deverá aparecer quando o formulário apresentar erros de validação local.

O carregamento não poderá provocar múltiplos envios, limpar dados antecipadamente ou interferir nas requisições existentes.

### 6.4. Estilização

O GIF deverá ser exibido em dimensões discretas, sem ocupar grande parte da página.

A aparência deverá combinar com os formulários já aprovados, preservando seus alinhamentos e dimensões.

## 7. Preservação das funcionalidades existentes

As alterações deverão preservar:

- Cadastro e autenticação de administradores.
- Navbar unificada.
- Carrossel de líderes da Home.
- Footer interativo.
- Dashboard e suas KPIs.
- Gráfico de vitórias e derrotas.
- Cadastro de líderes.
- Cadastro de Pokémon.
- Limites de oito líderes e seis Pokémon por líder.
- Consulta individual dos líderes.
- Consulta de equipes Pokémon.
- Exclusão de líderes com `ON DELETE CASCADE`.
- Comunicação entre o front-end e a API.
- Integração com o MySQL.

Não modificar regras de negócio, contratos de API, consultas SQL ou estrutura do banco de dados nesta requisição.

## 8. Diretrizes de implementação

- Utilizar HTML, CSS e JavaScript puro.
- Não instalar novas bibliotecas.
- Preservar a organização de diretórios existente.
- Reutilizar estilos já aprovados sempre que possível.
- Não introduzir padrões avançados desnecessários.
- Não modificar arquivos sem relação com os objetivos desta requisição.
- Priorizar a resolução de 1920 × 1080.
- Manter cuidados básicos para evitar cortes e sobreposições em resoluções menores.
- Preservar os arquivos de imagens locais.
- Não realizar commits automaticamente.

A implementação deverá acontecer de forma incremental, permitindo identificar e corrigir possíveis regressões.

## 9. Estratégia de desenvolvimento

A requisição deverá ser executada em etapas.

**Etapa 1 — Análise e planejamento**

O OpenCode deverá identificar o código legado, os sistemas de mensagens existentes e os pontos em que o GIF será utilizado.

Apresentar uma relação dos arquivos que pretende criar, modificar ou remover, justificando cada alteração.

Nenhum arquivo deverá ser modificado durante esta etapa.

**Etapa 2 — Limpeza e documentação**

Após aprovação, remover somente código comprovadamente obsoleto e organizar os comentários.

**Etapa 3 — Padronização de mensagens**

Implementar o padrão aprovado, preservando as validações e os retornos da API.

**Etapa 4 — Carregamento**

Integrar o GIF fornecido aos formulários selecionados.

**Etapa 5 — Testes**

Validar as alterações e corrigir eventuais regressões.

## 10. Critérios de aceitação

A requisição será considerada concluída quando:

- O código legado identificado e aprovado para remoção tiver sido eliminado.
- Os arquivos relevantes apresentarem comentários claros e consistentes.
- As mensagens de sucesso, erro e aviso utilizarem uma identidade visual padronizada.
- Os formulários exibirem corretamente o GIF durante as requisições.
- Os botões de cadastro impedirem múltiplos envios durante o carregamento.
- Todas as funcionalidades anteriormente aprovadas continuarem funcionando.
- Nenhum arquivo necessário tiver sido removido.
- Nenhuma dependência nova tiver sido instalada.
- Nenhuma modificação não autorizada tiver sido realizada no MVC ou no banco.
- Os testes de regressão forem concluídos sem falhas.

## 11. Entregáveis

Ao final do planejamento, apresentar:

1. Inventário dos arquivos e trechos legados.
2. Relação das mensagens existentes e proposta de padronização.
3. Proposta visual e técnica do componente de aviso.
4. Estratégia de implementação do GIF.
5. Lista de arquivos que serão criados, modificados ou excluídos.
6. Riscos e medidas para preservar as funcionalidades existentes.
7. Ordem de implementação e plano de testes.

A execução do Build dependerá de aprovação explícita do planejamento.

**Estado da REQ-010: aguardando revisão e aprovação do responsável pelo projeto.**