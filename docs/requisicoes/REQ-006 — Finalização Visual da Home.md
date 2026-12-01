# REQ-006 — Finalização Visual da Home

## 1. Contexto

O League Scout é um projeto acadêmico inspirado na região de Unova de Pokémon Black 2/White 2.

A Home já possui navbar reutilizável, banner principal, carrossel de líderes e footer interativo.

Esta requisição tem como objetivo realizar os últimos ajustes visuais da Home, sem modificar suas funcionalidades.

Leia o `AGENTS.md` e analise a estrutura atual do projeto antes de propor alterações.

## 2. Ajuste 1 — Transição entre banner e carrossel

Criar uma transição visual em degradê entre a parte inferior do banner principal e o início da seção do carrossel de líderes.

Requisitos:

- Preservar a imagem e os textos atuais do banner.
- Fazer a transição suavemente, utilizando um degradê CSS.
- Evitar divisões bruscas entre as duas seções.
- Harmonizar as cores do degradê com a imagem do banner e o fundo do carrossel.
- Não alterar o funcionamento do carrossel.
- Não adicionar JavaScript apenas para realizar o degradê.

## 3. Ajuste 2 — Reformulação visual da seção Sobre mim

Melhorar a apresentação da seção Sobre mim, que atualmente possui menos destaque visual que as demais partes da Home.

Diretrizes:

- Utilizar uma composição organizada em duas colunas, com área para imagem e área para texto.
- Preservar o conteúdo textual existente, permitindo apenas pequenos ajustes de organização e formatação.
- Destacar o título Sobre mim.
- Melhorar espaçamento, alinhamento, proporções e hierarquia visual.
- Manter a identidade visual do League Scout, incluindo suas fontes e cores.
- Reservar espaço para uma futura pixel art do desenvolvedor acompanhado de Hydreigon.
- Não criar, baixar nem substituir imagens sem autorização.
- Caso a pixel art ainda não esteja disponível, manter um placeholder discreto ou preservar temporariamente a imagem existente.

## 4. Restrições

- Utilizar somente HTML e CSS, salvo necessidade real de JavaScript.
- Priorizar a resolução 1920 × 1080.
- Não modificar o MVC, a API ou o banco de dados.
- Não alterar autenticação, Login, Cadastro ou Dashboard.
- Não modificar as funcionalidades da navbar, do carrossel ou do footer.
- Não instalar bibliotecas.
- Preservar os ajustes manuais já realizados pelo responsável pelo projeto.
- Manter o código simples e compreensível para apresentação acadêmica.

## 5. Critérios de aceitação

1. O banner apresenta uma transição suave até o carrossel.
2. Não há faixa de cor ou separação visual indesejada.
3. A seção Sobre mim apresenta melhor organização visual.
4. Existe espaço adequado para a futura pixel art.
5. O conteúdo original permanece preservado.
6. Nenhuma funcionalidade existente é comprometida.
7. A Home continua adequada à resolução 1920 × 1080.
8. Não há rolagem horizontal ou sobreposição de elementos.

## 6. Planejamento solicitado

Antes de implementar, apresente:

1. Arquivos que serão modificados.
2. Estratégia CSS para criar o degradê.
3. Proposta de layout para a seção Sobre mim.
4. Como será reservado o espaço da futura pixel art.
5. Possíveis impactos sobre o CSS existente.
6. Testes que serão realizados.

**Permaneça no modo Plan. Não modifique nenhum arquivo até o planejamento ser aprovado.**