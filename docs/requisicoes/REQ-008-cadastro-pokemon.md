# REQ-008 — Cadastro de Pokémon

**Projeto:** League Scout  
**Etapa:** Especificação para planejamento e implementação do front-end com OpenCode  
**Prioridade:** Desktop, 1920 × 1080  
**Referência visual:** Protótipo de baixa fidelidade fornecido pelo responsável e página já aprovada de Cadastro de Líderes (REQ-007)

## 1. Objetivo

Implementar a página administrativa de **Cadastro de Pokémon**, mantendo a mesma identidade visual, sidebar, organização e simplicidade da página de Cadastro de Líderes. A nova interface permitirá ao administrador informar os dados de um Pokémon e associá-lo a um líder de ginásio já cadastrado. Nesta requisição, o OpenCode cuidará **somente do front-end**: não implementar o `INSERT`, endpoint POST, Model, Controller nem mudanças no banco de dados.

## 2. Fonte de dados e estrutura existente

A tabela `pokemon`, já existente no MySQL, possui:

```sql
CREATE TABLE IF NOT EXISTS pokemon (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(55) NOT NULL,
    nivel INT NOT NULL,
    tipo_primario VARCHAR(45) NOT NULL,
    tipo_secundario VARCHAR(45) DEFAULT NULL,
    data_registro DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    lider_ginasio_id INT NOT NULL,
    CONSTRAINT chk_pokemon_nivel CHECK (nivel BETWEEN 1 AND 100),
    CONSTRAINT fk_pokemon_lider FOREIGN KEY (lider_ginasio_id)
        REFERENCES lider_ginasio(id) ON DELETE CASCADE
);
```

Os campos `id` e `data_registro` são preenchidos pelo MySQL e **não** devem constar no formulário. A aplicação já possui a rota **`GET /dashboard/listar`**, que retorna líderes cadastrados; utilizá-la para preencher o select de Líder. Consultar o formato efetivo da resposta no código existente, sem pressupor nomes de propriedades diferentes dos já utilizados pela Dashboard.

## 3. Arquivos e escopo de alterações

**Arquivos sugeridos para criar:**

- `public/dashboard/cadastro-pokemon.html`
- `public/css/dashboard-cadastro-pokemon.css`
- `public/js/cadastro-pokemon.js`

**Arquivos existentes com alterações pontuais autorizadas:**

- `public/dashboard/liga-dashboard.html` — habilitar o item *Cadastrar Pokémon* na sidebar.
- `public/dashboard/cadastro-lideres.html` — habilitar o mesmo item na sidebar.
- `public/css/dashboard-liga.css` — somente se necessário para reutilização visual, evitando duplicações.

Consultar os nomes e classes reais antes de editar. **Não modificar** o funcionamento da Dashboard, REQ-007, Home, carrossel, autenticação ou outros arquivos. A sidebar deve indicar o item **Cadastrar Pokémon** como ativo na nova página e preservar o destaque correspondente nas demais páginas.

## 4. Layout e identidade visual

Reproduzir a estrutura do protótipo de baixa fidelidade:

- Sidebar administrativa à esquerda, com logo e três itens: **Líderes**, **Cadastrar Líderes**, **Cadastrar Pokémon**, nessa ordem.
- Título **Cadastro de Pokémon** no topo da área principal, seguindo a hierarquia visual já aprovada.
- Formulário em um cartão centralizado, com **duas colunas**, labels acima dos campos e espaçamento semelhante ao da REQ-007.
- Distribuição dos campos:

| Linha | Coluna esquerda | Coluna direita |
|---|---|---|
| 1 | Nome | Nível |
| 2 | Tipo Primário | Tipo Secundário |
| 3 | Líder | Espaço vazio |

- Ações na parte inferior: **Cadastrar** (principal, vermelho) e **Cancelar** (secundário), com aparência consistente com o cadastro de líderes. O protótipo contém apenas Cadastrar, mas **Cancelar foi expressamente aprovado**.
- Manter fontes Montserrat / Inter, paleta visual existente e componentes já aprovados; reutilizar `dashboard-liga.css` e, se viável sem efeitos colaterais, os estilos compartilháveis de `dashboard-cadastro-lideres.css`. Não duplicar regras extensas nem reestruturar a estilização das telas existentes.
- Priorizar **1920 × 1080**, sem cortes, sobreposições e rolagem horizontal. Pode existir um breakpoint simples para larguras menores, respeitando a abordagem desktop-first.

## 5. Campos do formulário

| Campo visual | Coluna do banco | Controle | Obrigatório | Validação no front-end |
|---|---|---|---|---|
| Nome | `nome` | `input type="text"` | Sim | Texto não vazio após `trim()`, até 55 caracteres |
| Nível | `nivel` | `input type="number"` | Sim | Número inteiro entre **1 e 100** |
| Tipo Primário | `tipo_primario` | `select` | Sim | Um dos **18 tipos de Pokémon** |
| Tipo Secundário | `tipo_secundario` | `select` | Não | Vazio ou um dos **18 tipos de Pokémon** |
| Líder | `lider_ginasio_id` | `select` carregado pela API | Sim | ID de um líder selecionado dentre os recebidos |

Os dois selects de tipo devem apresentar os mesmos 18 tipos já usados no cadastro de líderes: Normal, Fogo, Água, Elétrico, Planta, Gelo, Lutador, Veneno, Terra, Voador, Psíquico, Inseto, Pedra, Fantasma, Dragão, Sombrio, Aço e Fada. Reaproveitar a nomenclatura e os valores definidos no projeto. O select de tipo secundário inicia em **"Sem tipo secundário"**, com valor vazio, que será convertido em `null` no objeto a ser enviado futuramente. Não tornar o campo obrigatório.

A tabela apresentada **não exige** que os dois tipos sejam diferentes. Não introduzir uma regra de bloqueio de tipos iguais sem aprovação explícita do responsável.

## 6. Select dinâmico de Líder

- Ao carregar a página, executar `fetch('/dashboard/listar')` usando o endpoint GET existente.
- Popular o select com os líderes **efetivamente retornados pelo banco**, inclusive líderes cadastrados depois, como Roxie; não escrever uma lista fixa de nomes nem IDs.
- Exibir o **nome** ao usuário, mas manter o **ID** como `value`, para corresponder à chave estrangeira `lider_ginasio_id`.
- Iniciar com a opção "Selecione um líder" (sem valor válido).
- Durante o carregamento, apresentar uma indicação simples; se ocorrer erro ou não existirem líderes, informar ao usuário e não permitir envio com líder inexistente.
- Não implementar novas consultas, rotas ou bibliotecas para obter líderes; usar a API já funcional.

## 7. Validações e experiência do formulário

- Preservar o padrão de validação em português que foi aprovado na REQ-007: mensagens por campo, destaque visual de erro, resumo quando necessário e foco no primeiro campo inválido.
- Validar obrigatoriedade de Nome, Nível, Tipo Primário e Líder; Tipo Secundário é opcional.
- Validar Nível como inteiro entre 1 e 100; `min="1"`, `max="100"`, `step="1"` no HTML.
- Nome tem `maxlength="55"`.
- O formulário não deve disparar requisição de cadastro quando houver valores inválidos.
- Prever uma área para exibir respostas reais de sucesso ou erro **após a futura integração**.
- **Cadastrar:** por enquanto, apenas validar e impedir o envio real; não fazer `POST`, não simular persistência, não mostrar sucesso fictício nem incluir mensagem provisória de "API pendente". Manter os dados preenchidos após validação bem-sucedida para facilitar a integração posterior.
- **Cancelar:** retornar diretamente à Dashboard em `/dashboard/liga-dashboard.html`, sem gravar dados.

## 8. Preparação para integração MVC posterior

Organizar a coleta de dados de forma clara e fácil de revisar; o objeto futuro deverá seguir exatamente esta estrutura:

```js
var dados = {
    nome: nome,
    nivel: Number(nivel),
    tipo_primario: tipoPrimario,
    tipo_secundario: tipoSecundario === "" ? null : tipoSecundario,
    lider_ginasio_id: Number(liderId)
};
```

O responsável pelo projeto implementará posteriormente o endpoint de cadastro e o respectivo MVC, incluindo a regra de **máximo seis Pokémon por líder**, validações de servidor e tratamento das restrições MySQL. Não tentar impor esse limite usando arrays simulados ou uma contagem local; a tabela enviada não contém essa regra como `CHECK`.

## 9. Restrições do OpenCode

- Ler e respeitar o `AGENTS.md` na raiz do repositório.
- Não modificar `src/models`, `src/controllers`, `src/routes`, `app.js`, `database.js`, scripts SQL ou credenciais.
- Não instalar dependências nem adicionar frameworks; utilizar HTML, CSS e JavaScript puro.
- Não inserir Pokémon fictícios, não criar dados mockados de líderes e não implementar endpoint POST de cadastro.
- Não alterar telas já aprovadas além dos links pontuais da sidebar.
- Não realizar commits automaticamente.
- Priorizar código simples, organizado, compreensível e fácil de explicar durante a apresentação acadêmica.

## 10. Critérios de aceitação e testes

1. A página abre pela sidebar a partir da Dashboard e da tela de cadastro de líderes.
2. Os três itens da sidebar funcionam conforme suas rotas reais, com o item atual destacado.
3. A aparência mantém o padrão visual da REQ-007 e segue as duas colunas do protótipo.
4. O select de Líder exibe nomes reais obtidos por `GET /dashboard/listar`, e cada opção utiliza o ID do registro.
5. Nome, Nível, Tipo Primário e Líder são obrigatórios; Tipo Secundário pode ficar vazio.
6. Nível `0`, `101`, negativo, decimal e vazio são bloqueados; nível inteiro `1` a `100` é aceito.
7. Cadastro sem Tipo Secundário passa na validação e deixa o dado preparado como `null`.
8. Com os dados válidos, não ocorre `POST` nem mensagem falsa de cadastro realizado.
9. Cancelar volta à Dashboard.
10. Layout preservado em 1920 × 1080, sem rolagem horizontal ou elementos cortados.
11. Nada no MVC, banco de dados ou recursos aprovados é modificado.

## 11. Fluxo de trabalho: PLAN → revisão → BUILD

**Primeiro, usar o modo Plan.** Ler `AGENTS.md`, analisar a REQ-008, inspecionar os arquivos atuais da Dashboard e da REQ-007 e apresentar o planejamento detalhado **sem modificar arquivos**. Explicar arquivos a criar e modificar, classes reaproveitadas, estratégia de popular o select de líderes, validações, navegação, testes e quaisquer pendências. O responsável revisará e aprovará o planejamento antes do Build.
