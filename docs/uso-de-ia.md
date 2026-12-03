# Registro de uso de IA

## Ferramentas

| Ferramenta | Para quê | Plano |
|---|---|---|
| Claude Code, modelo Claude Opus 5 | implementação, testes, mensagens de commit, revisão | pago; nenhum limite atrapalhou |
| Claude Code, modelo Claude Opus 5.5 | pacote de contexto, linter, slides e esta retrospectiva (nov. e dez. de 2026) | pago; nenhum limite atrapalhou |
| Claude Code, modelo Claude Opus 5 | as duas propostas de arquitetura, em [`entrega-arquitetura/prompts.md`](entrega-arquitetura/prompts.md) | pago |

## Como usamos

1. **Antes da IA (maio de 2025).** O classroom e o modelo de domínio do IAM foram escritos
   à mão, num pacote `poo.iam` dentro da aplicação.
2. **Arquitetura.** Pedimos duas propostas, com prós, contras e atributos de qualidade,
   e proibimos a IA de recomendar uma. A escolha foi do grupo (ADR-001).
3. **Implementação (a partir de agosto de 2026).** Sessões de Claude Code com o README do
   núcleo e as histórias como contexto. O pacote do classroom foi refatorado num núcleo
   genérico, e cada capacidade nova entrou junto com os testes dela, num commit que
   explica o porquê. O guia que a IA lê a cada sessão é o [`CLAUDE.md`](../CLAUDE.md).
4. **Revisão.** Os testes de invariante (`ConsultabilidadeTest`, `AlcanceDaClausulaTest`)
   foram auditados por nós. Foi nessa auditoria que apareceram os erros listados abaixo.

## Estrutura de prompt

Todo pedido de implementação segue cinco partes: **contexto** (o `CLAUDE.md` e o README do
núcleo, lidos pela ferramenta a cada sessão, mais as histórias envolvidas), **tarefa** (uma
capacidade por vez), **critérios de qualidade** (testes junto, limites do linter, nenhuma
dependência nova no núcleo), **restrições** (o que a IA não decide, como a escolha entre
alternativas de arquitetura) e **formato de saída** (código, testes e uma mensagem de commit
que explique o porquê). O exemplo completo está em
[`entrega-arquitetura/prompts.md`](entrega-arquitetura/prompts.md).

## Registro de interações

No formato do apêndice do enunciado, uma linha por entrega relevante. As linhas até
setembro foram reconstruídas do git (data e resultado vêm dos commits): os prompts daquelas
sessões não foram guardados, então a coluna resume a tarefa pedida, e os ajustes manuais
são só os que o histórico registra. As linhas de novembro e dezembro vêm da sessão desta
entrega, cujos prompts estão guardados; alguns aparecem literalmente logo abaixo.

| Data | Ferramenta (plano) | Etapa | Prompt (resumo) | Resultado e verificação | Ajustes manuais |
|---|---|---|---|---|---|
| mai/25 | nenhuma | 5. Backend | (escrito sem IA) classroom, usuários, grupos, permissões e condições | primeira versão do domínio | todo o código |
| 27/08 | Claude Code (pago) | 5. Backend | completar permissões em atividades, negação explícita e testes de API | testes de API do classroom verdes (`a08e262`) | não registrado |
| 29/08 | Claude Code (pago) | 6. Frontend | sessão por cookie, botões pelas permissões do backend, página de pessoas | `lib/permissoes.ts` apagado: a tela pergunta ao backend (`7cd048e`, `bfbdc60`) | não registrado |
| 29/08 | Claude Code (pago) | 5. Backend | separar o núcleo genérico do classroom; condição na concessão, não na ação | os 66 testes existentes passaram sem mudança (`477186a`) | não registrado |
| 29/08 | Claude Code (pago) | 5. Backend | condição como árvore; decisão explicada; política como documento | testes novos por capacidade (`423a666`, `e169777`, `14b1328`) | não registrado |
| 29/08 | Claude Code (pago) | 5. Backend | "quem pode isto?" e "sobre o que posso agir?", com saída em SQL | testes de consulta; aqui entrou o erro 1 (`02a2d3c`, `5604d3f`) | não registrado |
| 29/08 | Claude Code (pago) | 5. Backend | permissões efetivas por recurso | revelou o erro 3, corrigido no mesmo dia (`f388a25`, `2f6c2b8`) | não registrado |
| 04/09 | Claude Code (pago) | 5. Backend | núcleo como módulo sem dependências; contrato de integração na `spi` | `mvn dependency:tree` só com o JUnit (`2cddafc`, `29882d1`) | não registrado |
| 04/09 | Claude Code (pago) | 5. Backend | padrões e curingas, catálogo, operadores de número e tempo, papéis e sessões, política no recurso | `ConsultabilidadeTest` criado; aqui entrou o erro 2 (`7dcbc45` a `35a517b`) | não registrado |
| 05/09 | Claude Code (pago) | 5 e 6. Console | segunda aplicação, com vocabulário criado na tela, e a explicação do "por que não?" | `ConsoleTest` verde (`6ffdabc`, `7e4063e`, `bb28321`) | não registrado |
| 11/09 | sem coautoria declarada | Revisão | auditoria dos testes de invariante | erros 1, 2 e 4 corrigidos; regra do teste completo no `CLAUDE.md` (`9b57c81`) | o commit inteiro |
| 21/10 | Claude Code (pago) | Arquitetura | propor duas arquiteturas, sem recomendar uma | duas propostas comparadas por atributo de qualidade | o grupo escolheu e escreveu a ADR-001 |
| 24/11 (commit em 02/12) | Claude Code (pago) | 3. Guia de código | Checkstyle com limites de tamanho e complexidade | 2 métodos estouraram e foram divididos; 174 testes verdes | o grupo fixou os limites |
| 24/11 (commit em 02/12) | Claude Code (pago) | 1. Pacote de contexto | ADRs, contrato da biblioteca e este registro | ADRs e contrato conferidos contra o código | o grupo corrigiu a medida de autoria: o `git blame` creditava à IA código nosso só refatorado |
| 24/11 a 02/12 | Claude Code (pago) | Demonstração | slides no modelo da disciplina, a partir do deck de arquitetura | respostas da API conferidas no console rodando | o grupo cortou o deploy, devolveu as histórias e o C4 e reordenou os slides |
| 02/12 | Claude Code (pago) | Retrospectiva | avaliar a entrega contra os critérios do enunciado, sem mudar nada | um agente separado estimou a nota e apontou lacunas e contradições | o grupo escolheu o que corrigir |
| 02/12 | Claude Code (pago) | Demonstração | tour guiado do console em Playwright, que o apresentador avança pelo teclado | o modo `TOUR_AUTO=1` roda cada passo sem janela e falha se um elemento não aparecer (`5886ae3`) | a ideia do tour e a divisão da fala são do grupo |
| 02/12 | Claude Code (pago) | 6. Console | simplificar a interface do console, que o grupo achou confusa | tour verde, lint e tipos sem erro, telas revisadas por captura (`c64763c`) | o grupo pediu a mudança e escolheu simplificar no lugar, sem reescrever |
| 02/12 | Claude Code (pago) | 6. Console | aba Mapa: pessoas, grupos e políticas num diagrama | lógica do grafo conferida com asserts; tour verde (`525b050`). A IA introduziu um erro de classe CSS que só apareceu na captura, e corrigiu | a ideia do diagrama de herança é do grupo |

### Prompts desta entrega, como foram escritos

Pedidos curtos, dentro de uma sessão em que a ferramenta já tinha lido o `CLAUDE.md`, o
README do núcleo e o modelo de slides da disciplina:

> Tenho uma apresentação e preciso adaptar o código / exemplos a ela. Quero discutir o que
> fazer e como proceder

> eu sei, mas eu escrevi boa parte do projeto sem IA. Parte dele foi refatorado de quando eu
> só tinha o classroom. Você deveria verificar melhor do que só usar o git blame

Esse segundo corrigiu a medida de autoria: a primeira estimativa, pelo `git blame`, dava
~92% do núcleo à IA.

> depois verifica se a ordem dos slides tá correta, porque o c4 código está depois de
> pacote de contexto e guia de prompts. a ordem dos slides precisa fazer sentido na
> apresentação


Boa parte do trabalho com a IA foi **refatorar código escrito sem ela**. Refatorar
reescreve as linhas, então nenhuma métrica de linha mede autoria aqui. Medimos de três
jeitos, em 24/11/2026, e cada um tem um ponto cego:

| Medida | Resultado | O que ela não vê |
|---|---|---|
| Commits com `Co-Authored-By: Claude` | 33 de 68 até 11/09/2026, o primeiro em 27/08. Os 6 commits desta entrega (02/12) também têm | o que foi escrito à mão dentro de uma sessão com a IA |
| Última versão de cada linha, seguindo movimentações entre arquivos (`git blame -w -M -C -C -C`) | `iam-core`: 94% em commits com IA · backend do classroom: 48% sem IA · frontend do classroom: 35% sem IA | a lógica original de uma linha que a refatoração reescreveu |
| Primeiro commit em que aparece cada classe do `iam-core` | **9 de 59 nasceram sem IA**, e são justamente o modelo de domínio: `User`, `Group`, `Permission`, `PermissionHolder`, `MembershipManager`, `Action`, `Resource`, `ResourceType`, `PermissionCondition` | um conceito que mudou de nome no caminho |

O que dá para afirmar com segurança: o modelo de domínio é do código escrito sem IA, e
foi a partir dele que o núcleo foi refatorado com ela. As capacidades que vieram depois
(condição como árvore, consultas reversas, explicação, papéis, SPI) nasceram em sessões
com a IA.

## Proporção do código do `iam-core`

**Critério:** o núcleo genérico foi refatorado a partir do nosso código e conta como
nosso. As extensões que vieram depois contam como da IA. A fronteira é o commit
`477186a`, que separou o núcleo genérico da aplicação. Cada arquivo atual foi seguido até
o seu primeiro ancestral (`git log --follow -M -C`):

| Grupo | Arquivos | Linhas | Só código¹ |
|---|---|---|---|
| **A · nasceu no nosso código, sem IA** (maio de 2025) | `User`, `Group`, `Permission`, `PermissionHolder`, `MembershipManager`, `Action`, `PermissionCondition` | 715 (**14%**) | 400 (14%) |
| **B · nosso código, refatorado com IA** (`477186a`) | `AuthorizationEngine` (era o `AccessResolver`, a decisão extraída do nosso enum), `Statement`, `Effect`, `PrincipalResource`, `Resource`, `ResourceType` | 491 (**10%**) | 266 (9%) |
| **C · extensões geradas com IA** | os outros 48: condição como árvore, consultas reversas, explicação, padrões e curingas, papéis e sessões, política no recurso, documento, SPI, fachada | 3.831 (**76%**) | 2.261 (77%) |
| **Total** (`iam-core/src/main`) | 61 | 5.037 | 2.927 |

¹ Sem linhas em branco e sem comentários.

**Limite inferior.** Os arquivos de A e B também cresceram com as extensões: o
`AuthorizationEngine` foi de 42 linhas, ao fim da refatoração, para 257. Contando como
nosso só o tamanho que eles tinham em `477186a`, o resultado fica A 9%, B 3% e C 88%.
O número verdadeiro está entre os dois recortes.

**O que nenhum dos dois vê:** o que foi escrito à mão dentro de sessões com a IA, e a
autoria das decisões de projeto, que não aparece em linha nenhuma.

## Critérios: o que a IA seguiu sozinha e o que precisou ser pedido

- **Sozinha:** escreveu os testes junto com cada capacidade; manteve o núcleo sem
  dependências depois que isso virou regra do módulo; explicou o porquê em cada commit.
- **Só com pedido explícito:** cobrir **todas** as espécies num teste de invariante.
  Sem pedido, ela escreveu o caso que ilustra (`Igual`) e chamou isso de "a matriz
  inteira". Depois do erro 1, isso virou regra no `CLAUDE.md`.

## Erros da IA

| # | O que aconteceu | Como percebemos e corrigimos | Commits |
|---|---|---|---|
| 1 | **"Quem pode?" devolvia o conjunto invertido para `Diferente`.** O extrator lia os valores da comparação e ignorava o operador. Perguntado quem podia ler um arquivo, o motor dizia "Bruno e Carla" e a consulta respondia "ninguém". | O teste dizia varrer "a matriz inteira" e varria um operador. Ao auditá-lo, ele passou a ser dirigido por `OperatorRegistry.nomes()` (44 combinações) e o extrator passou a reconhecer só a igualdade como "diz quem é". Virou regra no `CLAUDE.md`. | entrou em `02a2d3c`, corrigido em `9b57c81` |
| 2 | **Uma concessão presa a um objeto autorizava criar.** Recurso nulo (ações sem alvo, como criar) casava com qualquer padrão, então quem recebeu `CRIAR ARQUIVO/a9` passava a poder criar arquivos. | Escrevendo os testes de alcance da cláusula. Regra nova: pedido sem alvo só é alcançado por cláusula que não restringe o id. `AlcanceDaClausulaTest` fixa a regra. | entrou em `7dcbc45`, corrigido em `9b57c81` |
| 3 | **Uma permissão valia sobre recurso de outro tipo.** `EDITAR_POST` irrestrito do administrador também valia sobre uma turma. | Ao calcular permissões efetivas, que percorrem o catálogo inteiro, um mapa por turma diria `EDITAR_POST: true`. O motor passou a exigir que o tipo bata. | corrigido em `f388a25` |
| 4 | **Laço infinito numa corrente de pais com ciclo.** Uma pasta dentro da própria subpasta prendia a thread do pedido. | Teste com ciclo. A subida pela corrente passou a guardar os já visitados por identidade. | corrigido em `9b57c81` |

### Divergência da arquitetura

**Onde o código fugiu do projeto:** o "núcleo genérico" importava `poo.classroom` e
`poo.api`, e `Action` e `ResourceType` eram enums fechados com valores do classroom. Isso
vinha da época em que o IAM era um pacote dentro do classroom, e continuou assim no
primeiro commit feito com a IA (`a08e262`). Contrariava a HU-02: o núcleo não era
reutilizável sem ser editado.

**Como corrigimos:** primeiro separamos os pacotes e transformamos o vocabulário em
interfaces (`477186a`). Depois o núcleo virou um módulo Maven próprio (`2cddafc`). Agora
é o compilador que garante a fronteira, e não disciplina.

## Lição, e o que faríamos diferente

A IA escreve o teste que **ilustra** a regra. Passamos a exigir o teste que a
**sustenta**: a lista de casos vem da fonte da verdade, e espécie nova sem caso quebra o
teste em vez de passar por ele.

Se começássemos de novo:

- **Guardar os prompts desde o primeiro dia.** Este registro teve de ser reconstruído dos
  commits, e a coluna de ajustes manuais ficou incompleta por isso.
- **Escrever o guia e o linter antes do código,** e não depois. Os limites de tamanho
  pegaram dois métodos que já estavam prontos.
- **Pedir o teste de invariante já na forma completa** ("um caso por operador do
  registro"), em vez de descobrir na auditoria que ele testava só um.
- **Pedidos menores.** Alguns commits juntaram várias capacidades, o que dificultou revisar
  e rastrear onde um erro entrou.
