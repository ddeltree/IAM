# Notas para quem trabalha neste repositório

## Teste que varre um conjunto de tipos varre o conjunto inteiro

No `backend/iam-core`, quando um teste sustenta uma invariante percorrendo as **espécies**
de alguma coisa — os operadores de `condition/Operadores`, os nós de `ResourceConstraint`
ou de `Condition`, as formas de `ResourcePattern`, os efeitos de `Effect` —, a lista de
espécies tem de vir da fonte da verdade, e não de uma amostra escrita à mão:

```java
for (String nome : OperatorRegistry.padrao().nomes()) { ... }   // sim
for (String nome : List.of("Igual", "Diferente")) { ... }       // não
```

e o teste termina conferindo que cobriu todas elas, para que **espécie nova sem caso
quebre o teste em vez de passar por ele**. `ConsultabilidadeTest` é o modelo:
`aPodaEAVarreduraConcordamEmTodoOperador` é dirigido por `OperatorRegistry.nomes()` e
falha se algum operador ficar de fora.

**Por quê.** A garantia que este núcleo anuncia — *"a extração de restrição só escolhe
candidatos; o motor avalia cada sobrevivente; um erro no extrator custa desempenho, nunca
acesso indevido"* — era conferida por um teste que dizia varrer "a matriz inteira" e
varria **um** operador, o `Igual`. Foi exatamente ali que o `PrincipalConstraintExtractor`
pôde devolver o conjunto **invertido** para o `Diferente`: perguntado quem podia ler um
arquivo, o motor dizia "Bruno e Carla" e a consulta respondia "ninguém". A poda decidindo,
que é o que o módulo promete que nunca acontece — e escondendo acesso numa resposta de
auditoria, que é o pior sentido para se errar.

Uma matriz com um caso por espécie não é rigor extra: é a diferença entre um teste que
sustenta a invariante e um que a ilustra. E o custo é baixo — as 44 combinações daquele
teste cabem numa classe que roda inteira em 136 ms.

**Consequência de projeto.** Se uma espécie não se deixa enumerar, o enumerador faz parte
da mudança. Foi por isso que `OperatorRegistry.nomes()` passou a existir junto com a
correção: sem ele, a lista voltaria a ser escrita à mão.

## Quando o linter quebra o build, refatore

`backend/iam-core/checkstyle.xml` mede tamanho e complexidade e roda em `mvn validate`,
antes de compilar. Método que estoura se divide com a suíte verde antes e depois, como
foi feito com `PolicyQuery.candidatos` e `ConditionDocument.ler` quando o linter entrou.
Os limites mudam só por decisão do grupo, dita na mensagem do commit.

## Camadas

| Camada | Onde | O que pode |
|---|---|---|
| Núcleo | `backend/iam-core`, pacote `poo.iam` e subpacotes | importa só `java.*` e `poo.iam.*`; o módulo Maven garante |
| ↳ motor e modelo | `poo.iam` | decide (`AuthorizationEngine`) e descreve quem pede e o que se pede |
| ↳ condição | `poo.iam.condition` | a árvore de condições e os operadores; leituras novas da árvore entram como `ConditionVisitor` |
| ↳ consultas | `poo.iam.query` | quem pode / onde posso; podam e perguntam ao motor, nunca decidem sozinhas |
| ↳ documento | `poo.iam.document` | política ↔ `Map`/`List`/`String`, sem biblioteca de JSON |
| ↳ contrato | `poo.iam.spi` | interfaces que a aplicação implementa |
| Adaptadores | `poo.classroom.iam`, `poo.console` | implementam a `spi` e montam o `Iam` |
| Rotas | `poo.api`, `poo.console.api` | pedem permissão (`Utils.hasPermissionOrThrow` no classroom) e respondem. Rota nova valida a entrada como o console faz (corpo vazio vira 400); as rotas antigas do classroom ainda não validam |

Uma capacidade nova do núcleo entra no núcleo, com teste no núcleo; a aplicação só a usa.

## Nomes, erros, comentários e testes

- **Nomes.** Conceitos herdados da AWS mantêm o nome dela (`Statement`, `Effect`, `Policy`,
  `Principal`, `Resource`); o resto é português do domínio (`Decisao`, `quemPode`,
  `ondePosso`). Teste se chama pela regra que sustenta (`aPodaEAVarreduraConcordamEmTodoOperador`).
- **Erros.** O núcleo lança `IllegalArgumentException` ou `IllegalStateException` com uma
  mensagem que diz o que veio. Acesso negado é uma `Decisao`, não exceção; quem vira 403 é
  a rota. O 403 não diz qual cláusula negou; quem quer o porquê pede a explicação (`explicar=true`), que existe para demonstrar o motor.
- **Comentários.** Dizem o porquê que o código não mostra. API pública do núcleo tem
  Javadoc; [`docs/contrato-da-lib.md`](docs/contrato-da-lib.md) acompanha a mudança.
- **Testes.** Toda capacidade entra junto com os seus testes, e `cd backend && mvn test`
  fica verde antes do commit. `ExemploDeAdaptacaoTest` é o exemplo de integração do
  README: mudou o contrato, muda o exemplo.

## Onde o trabalho acontece

O assunto do repositório é o `backend/iam-core` — o componente de autorização, sem
dependência de compilação nenhuma. `classroom`, `console`, `frontend` e `console-ui` são
aplicações dele, e existem para exercitá-lo. Antes de acrescentar capacidade ao núcleo,
`backend/iam-core/README.md` diz o que ele já faz e o que ele deliberadamente não faz.
