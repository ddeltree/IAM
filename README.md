# IAM — um sistema de autorização, e duas aplicações dele

O assunto é o **sistema de autorização**: um componente
genérico, inspirado no IAM da AWS, que decide se alguém pode uma ação sobre um
recurso — e que se deixa consultar. As duas aplicações existem para exercitá-lo,
não o contrário.

## Entrega final · Tópicos em Sistemas de Informação

José Davi Alexandre dos Santos · Davi Aloízio Lima Ribeiro · Wellington de Melo ·
Prof. Patrick Brito · apresentação em 04/12/2026

| Entregável | Onde |
|---|---|
| Pacote de contexto: histórias, ADRs, C4, contrato, modelo de dados | [`docs/`](docs/README.md) |
| Guia de código e linter | [`CLAUDE.md`](CLAUDE.md) · [`backend/iam-core/checkstyle.xml`](backend/iam-core/checkstyle.xml) · ESLint nos dois frontends |
| Registro de uso de IA | [`docs/uso-de-ia.md`](docs/uso-de-ia.md) |
| Retrospectiva | [`docs/retrospectiva.pdf`](docs/retrospectiva.pdf) |
| Slides da apresentação | [`docs/entrega-prototipo/slides.pdf`](docs/entrega-prototipo/slides.pdf) |
| Demonstração | tour guiado do console, rodando localmente: `cd console-ui && pnpm tour` ([roteiro e teclas](docs/entrega-prototipo/roteiro-demo.md)) |

**Sobre a publicação.** O produto é uma biblioteca que os backends importam, e não uma
aplicação com site e banco próprios (ADR-001). Por isso não há URLs no Render, na Vercel
ou no Neon; combinamos com o professor apresentar, no lugar, um tutorial de uso da
biblioteca (slides 11 a 13). O que se executa são as duas aplicações de demonstração
abaixo, localmente.

## O repositório

```
backend/iam-core/   o componente. Zero dependências de compilação.
backend/classroom/  uma aplicação: turmas, posts, atividades      :7000
backend/console/    outra: um console de IAM sem domínio fixo     :7001
frontend/           a interface do classroom                      :5173
console-ui/         a interface do console                        :5174
```

Duas aplicações, de formas opostas: o classroom declara o vocabulário todo em
enums, e o console deixa você criá-lo na tela. Nenhuma das duas sabe que a outra
existe. **Para ver o sistema funcionando, o console é a porta de entrada** — e há
um [roteiro de apresentação](ROTEIRO.md) com o passo a passo.

## O que o núcleo faz

Uma **cláusula** de política tem os quatro campos da AWS: efeito, padrão de
ação, padrão de recurso e uma condição.

```
ALLOW  EDITAR_POST  POST  { "Igual": { "recurso:autorId": ["${principal:id}"] } }
```

A condição mora na concessão, e não na ação — é o que permite dar a mesma
permissão com restrições diferentes a cada papel. A decisão segue a ordem da
AWS: **negação explícita vence; na ausência das duas, nega.**

A condição é **dado**, não código. Por isso o motor não responde só sim ou não:

| pergunta | rota |
|---|---|
| posso? | usada internamente por toda rota |
| por que foi negado? | `GET /permissoes?recurso=POST/1&explicar=true` |
| o que posso fazer aqui? | `GET /permissoes?recurso=TURMA/1&recurso=POST/2` |
| quem pode isto? | `GET /permissoes/quem-pode?acao=EXCLUIR_POST&recurso=POST/1` |
| sobre o que posso agir? | `GET /permissoes/onde-posso?acao=LISTAR_TURMAS` |
| como é a política? | `GET /iam/politicas` (só ADMIN) |

A última devolve um filtro que vira predicado em memória **ou** cláusula
`WHERE` — a mesma restrição, dois destinos.

Tem ainda grupos, políticas nomeadas anexáveis, políticas no próprio recurso,
papéis assumíveis e sessões. Detalhes em
[`backend/iam-core/README.md`](backend/iam-core/README.md), e o console em
[`backend/console/README.md`](backend/console/README.md).

## Como executar

Precisa de **JDK 17+**, **Maven** e **pnpm**.

```bash
cd backend
mvn install -DskipTests    # uma vez: os dois módulos dependem do iam-core
                           # como artefato, não pelo reator
```

### O console — comece por aqui

```bash
cd backend
mvn -pl console dependency:build-classpath -Dmdep.outputFile=cp.txt
java -cp "iam-core/target/classes:console/target/classes:$(cat console/cp.txt)" poo.console.Main

cd ../console-ui && pnpm install && pnpm dev
```

Abra <http://localhost:5174>. Ele sobe com um cenário pronto — um serviço de
arquivos com usuárias, grupos, políticas e um papel — escolhido para exercitar
cada capacidade do núcleo de uma vez. A primeira aba, **Mapa**, mostra esse cenário
num desenho: quem é membro de quê, e de que políticas cada um herda as regras.

### O classroom

```bash
cd backend
mvn -pl classroom dependency:build-classpath -Dmdep.outputFile=cp.txt
java -cp "iam-core/target/classes:classroom/target/classes:$(cat classroom/cp.txt)" poo.Main

cd ../frontend && pnpm install && pnpm dev
```

Abra <http://localhost:5173>. O Vite faz proxy de `/api` para o `:7000` — é o
que mantém tudo na mesma origem e faz o cookie de sessão chegar ao backend.

### Testes

```bash
cd backend && mvn test     # 59 no núcleo, 104 no classroom, 11 no console
```

O `mvn test` também roda o **Checkstyle** do núcleo antes de compilar, com limites de
tamanho e complexidade (método até 30 linhas, complexidade ciclomática até 10, até 5
parâmetros). Uma violação quebra o build. Nos frontends, `pnpm lint`.

## Primeiros passos no classroom

O estado vive em memória e some quando o servidor para. Ao subir só existe o
**ADMIN**, com id `1`. Não há senha: a autenticação é o cookie `uid` com o id
do usuário — é um trabalho de faculdade, não um sistema de login.

1. entre como `1` e crie um **professor** — anote o id devolvido;
2. entre como o professor e crie uma **turma**;
3. ainda como professor, crie um **aluno** pela tela de Pessoas da turma — ele
   já entra matriculado;
4. entre como o aluno e publique algo no mural.

A partir daí dá para ver o desenho funcionando. No post do aluno, o professor
responsável **exclui mas não edita**: corrigir texto alheio é da moderação, que
é do administrador. Editar é do autor.

## Estrutura

```
backend/
  pom.xml                    pai, três módulos
  iam-core/                  o componente — sem dependência nenhuma
    src/main/java/poo/iam/
      spi/                   o contrato de integração: 7 interfaces
      condition/             a árvore de condições (Composite + Visitor)
      document/              política ↔ documento, nos dois sentidos
      query/                 as consultas e os dois renderizadores
  classroom/                 vocabulário fechado, declarado em enums
    src/main/java/poo/classroom/       o domínio
    src/main/java/poo/classroom/iam/   a adaptação ao núcleo
    src/main/java/poo/api/             as rotas HTTP
    src/main/resources/politica-padrao.json   a política, como dado
  console/                   vocabulário aberto, criado na tela
    src/main/java/poo/console/         o cenário e os tipos livres
    src/main/java/poo/console/api/     as rotas, incluindo /simular
frontend/src/                a interface do classroom
console-ui/src/              a interface do console
docs/                        pacote de contexto, registro de IA, retrospectiva e slides
CLAUDE.md                    o guia de código que a IA lê a cada sessão
```
