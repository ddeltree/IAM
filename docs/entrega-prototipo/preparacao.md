# Preparação para a apresentação · 04/12

15 minutos, três blocos de fala. A regra da divisão: **cada um apresenta o que consegue
responder só com as notas de fala**. Pergunta técnica de arquitetura é sempre do José Davi.

| Ordem | Bloco | Slides | Tempo | Quem |
|---|---|---|---|---|
| 1 | O sistema: problema, exemplo Ana/Pedro, histórias | 1–5 | 2 min | Davi Aloízio |
| 2 | Arquitetura: ADRs e C4 | 6–10 | 2,5 min | José Davi |
| 3 | Tutorial de uso da biblioteca e as funcionalidades no console (tour guiado) | 11–14 | 5 min | José Davi |
| 4 | Como construímos com IA: contexto, guia, qualidade, uso | 15–18 | 2,5 min | Wellington |
| 5 | Os erros da IA | 19 | 2 min | Davi Aloízio |
| 6 | Encerramento e perguntas | 20 | 1 min | José Davi |

As notas de fala estão no [`slides.md`](slides.md), abaixo de cada slide, e no modo
apresentador do [`slides.html`](slides.html) (abra no navegador e aperte **P**).

**Se alguém faltar ou travar**, o José Davi assume aquele bloco pelas notas. Para travar sem
estrago, cada um tem uma frase de passagem.

---

## Davi Aloízio · o produto, e onde a IA errou nele

**Slides 1, 3, 4, 5 e 19.** Leia as notas de fala desses slides. O slide 4 (Ana e Pedro) é o
coração: se você entender ele, entende o resto do seu bloco.

**Em uma frase:** a biblioteca decide se alguém pode fazer algo, e consegue explicar a
decisão e responder ao contrário ("quem pode isto?").

| Pergunta provável | Resposta curta |
|---|---|
| Autorização é o quê? É login? | Não. Login (autenticação) é saber **quem** é. Autorização é decidir se essa pessoa **pode** fazer algo. |
| O que é `${principal:id}`? | Uma variável: vira o id de quem está pedindo. É o que deixa uma regra só valer para todo mundo ("o autor pode editar"). |
| Como as histórias foram priorizadas? | P0 é a base, P1 o mínimo do MVP, P2 o diferencial, P3 a evolução. As 5 do escopo são P0 a P2. |
| Por que uma biblioteca e não um sistema? | Ela é usada por dentro de outros sistemas, como o classroom e o console. Frase de passagem: *"o José Davi mostra isso na arquitetura"*. |
| Como vocês perceberam o erro 1? | Auditando o teste. Ele dizia cobrir todos os operadores, mas testava só o `Igual`. |
| O que mudou depois do erro 1? | O teste passou a pegar a lista de operadores do próprio código (44 combinações) e falha se faltar um. Virou regra no `CLAUDE.md`. |

**Frase de passagem:** *"essa parte o José Davi detalha."*

---

## Wellington · como construímos com IA

**Slides 15 a 18.** Leia as notas de fala desses slides e dê uma olhada no
[`docs/uso-de-ia.md`](../uso-de-ia.md), principalmente na tabela de proporção.

**Em uma frase:** demos à IA um pacote de contexto e um guia de regras, verificamos com
linter e testes, e medimos honestamente quanto do código veio dela.

| Pergunta provável | Resposta curta |
|---|---|
| O que tem no pacote de contexto? | Histórias, ADRs, C4, contrato da biblioteca, modelo de dados e o registro de uso de IA. Tudo em `/docs`. |
| Por que não tem contrato de API nem diagrama ER? | É uma biblioteca: não tem endpoints nem banco próprios. O `contrato-da-lib.md` faz o papel do contrato, e o documento de política em JSON é o modelo de dados. |
| Que linter, e que regras? | Checkstyle, que roda antes de compilar e quebra o build: método até 30 linhas, complexidade até 10, até 5 parâmetros. ESLint nos frontends. |
| O que é complexidade ciclomática? | O número de caminhos possíveis dentro de um método (cada `if`, laço ou `case` soma um). |
| Quantos testes? | 59 no núcleo, 174 contando as duas aplicações. Todos passam. |
| Que ferramenta de IA? | Claude Code, com os modelos Claude Opus 5 e 5.5, plano pago. Nenhum limite atrapalhou. |
| Como mediram quanto veio da IA? | Seguindo cada arquivo do núcleo até a origem no git: 14% nasceu sem IA, 10% é código nosso refatorado com IA, 76% são extensões geradas com IA. O `git blame` dava 92%, mas enganava: refatorar reescreve as linhas. |
| Como era o prompt? | Cinco partes: contexto, tarefa, critérios, restrições e saída. O exemplo está no slide 16: pedimos duas arquiteturas e proibimos a IA de escolher. |

**Frase de passagem:** *"o José Davi responde essa."*

---

## José Davi · arquitetura, demonstração e perguntas

**Slides 6 a 14 e 20.** O que estudar, por ordem de retorno:

1. As notas de fala dos slides 6 a 14. Os slides 11 a 13 são o tutorial de uso, que o professor pediu: siga o código de [`ExemploDeAdaptacaoTest`](../../backend/iam-core/src/test/java/ExemploDeAdaptacaoTest.java) uma vez, de cima a baixo.
2. O [`backend/iam-core/README.md`](../../backend/iam-core/README.md): "O modelo", "As
   condições são dado", "As cinco perguntas", "Papéis…" e "O que ele deliberadamente não faz".
3. As "Perguntas que provavelmente virão", no fim do [`ROTEIRO.md`](../../ROTEIRO.md).
4. Rodar o tour duas vezes com janela (`cd console-ui && pnpm tour`), lendo os cartões em voz alta.

### Conceito do enunciado → onde foi aplicado

| O enunciado pede | Onde está | Em uma frase |
|---|---|---|
| ADRs | `docs/adr/`, slide 6 | biblioteca embutida · condição como dado · o filtro nunca decide |
| C4 | `docs/c4/`, slides 7 a 10 | quatro níveis; o núcleo aparece pontilhado dentro de cada API |
| Camadas | `CLAUDE.md`, tabela "Camadas" | rotas pedem permissão, adaptadores implementam a `spi`, o núcleo decide; o núcleo não importa nada de fora (o Maven garante) |
| Contrato | `docs/contrato-da-lib.md` | a fachada `Iam`, as 7 interfaces da `spi` e os erros |
| Modelo de dados | documento de política, `diagrama.puml` | efeito, ação, recurso e condição, como na AWS |
| Clean Code e limites | `CLAUDE.md`, `checkstyle.xml` | nomes do domínio, métodos curtos, o linter quebra o build |
| Tratamento de erros | `CLAUDE.md`, "Erros" | negar é uma `Decisao`, não exceção; quem vira 403 é a rota |
| Testes | 174, `ConsultabilidadeTest` | o teste de invariante cobre todos os operadores, pela lista do próprio código |
| Pacote de contexto e prompt | `/docs`, `uso-de-ia.md` | o que a IA lê; prompt em cinco partes |
| Publicação | README, "Sobre a publicação" | é uma biblioteca; combinado com o professor, a apresentação é um tutorial de uso dela, e o console roda local |

### Perguntas técnicas prováveis

| Pergunta | Resposta curta |
|---|---|
| Por que biblioteca, e não um serviço de autorização? | ADR-001: decisão em memória, sem rede; testa sem subir nada; o filtro vira `WHERE` ao lado do banco da aplicação. Custo: cada aplicação tem a sua cópia da política. |
| Onde fica a regra de negócio? | Na política, como dado. A rota só pergunta ao motor; não há `if` de permissão no controller. |
| Como o motor decide? | Junta as cláusulas de quem pede e de quem ele herda (grupos, papel). Um DENY que casa vence; senão, um ALLOW que casa permite; se nada casa, nega. |
| Por que a condição é uma árvore? | ADR-002: uma função só se executa; a árvore se avalia, vira JSON, se explica e vira filtro. Composite nos nós, Visitor para cada leitura. |
| O "quem pode?" pode errar? | Pode ficar lento, nunca liberar a mais. O filtro devolve sempre um superconjunto e o motor confirma cada candidato (ADR-003). |
| E o desempenho? | A decisão percorre só a política de quem pede, que é pequena. As consultas podam antes de avaliar. |
| Papel e grupo são a mesma coisa? | Não. O grupo vale sempre; o papel só enquanto é exercido, numa sessão. Sob o papel, `principal:id` é o id da sessão. Mostre com `pnpm tour --ato 5`. |
| E compartilhar um recurso? | Política no próprio recurso, como no S3: o dono concede sem mexer na política de ninguém. `pnpm tour --ato 4`. |
| Por que não publicaram? | É uma biblioteca: quem publica é o sistema que a usa. Combinamos com o professor apresentar um tutorial de uso; o console roda localmente para demonstrar. |

---

## No dia

- [ ] `cd console-ui && TOUR_AUTO=1 pnpm tour`: diz "21/21 passos ok"?
- [ ] Notebook carregado, com o navegador aberto no `slides.html`.
- [ ] Passador de slides: ele também avança o tour (manda PageDown).
- [ ] Se o tour falhar na hora: `docs/entrega-prototipo/roteiro-demo.md`, "plano B".
