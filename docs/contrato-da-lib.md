# Contrato da biblioteca `iam-core`

O `iam-core` não tem endpoints HTTP: ele é chamado de dentro do backend de quem o usa.
O contrato dele tem duas faces:

- **o que a aplicação chama:** a fachada `Iam`, que responde as cinco perguntas;
- **o que a aplicação implementa:** as interfaces de `poo.iam.spi`.

O exemplo executável de ponta a ponta é
[`ExemploDeAdaptacaoTest`](../backend/iam-core/src/test/java/ExemploDeAdaptacaoTest.java).
Como ele é teste, se este contrato mudar o build quebra.

## Montagem

```java
Iam iam = IamFactory.novo()
    .atributos(provedorDeArquivo)        // AttributeProvider... (um por tipo de recurso)
    .principais(diretorio)               // PrincipalDirectory   (opcional)
    .catalogo(catalogo)                  // ActionCatalog        (opcional)
    .politicasDeRecurso(provedor)        // ResourcePolicyProvider (opcional)
    .operador(new MeuOperador())         // ConditionOperator    (opcional, HU-16)
    .construir();
```

| Faltou fornecer | Efeito |
|---|---|
| `principais(...)` | `iam.consultas()` devolve `null`: sem saber quem existe, não há como enumerar quem pode |
| `catalogo(...)` | `iam.efetivas()` devolve `null`: sem saber o que existe, não há o que listar |
| `atributos(...)` de um tipo | vale o provedor de reserva (`iam.contexto().registrarPadrao(...)`). Sem nenhum, as condições sobre `recurso:*` daquele tipo não encontram valor |

## As cinco perguntas

| Pergunta | Chamada | Entrada | Saída |
|---|---|---|---|
| Posso? (HU-01) | `iam.motor().isAllowed(p, perm, r)` | `Principal`, `Permission`, `Resource` (nulo para ações sem alvo, como criar) e, opcionalmente, `Map<String, List<String>>` com chaves de requisição | `boolean` |
| Por que sim ou não? (HU-09) | `iam.motor().avaliar(p, perm, r)` | a mesma | `Decisao`: `PERMITIDO`, `NEGACAO_EXPLICITA` ou `NEGACAO_PADRAO`, a cláusula decisiva, a origem (usuário, grupo, papel ou recurso) e um motivo em texto |
| | `iam.motor().explicar(p, perm, r)` | a mesma | `Explicacao`: cada cláusula sobre a permissão, com `alcancaORecurso` e `condicaoPassou` separados, mais o contexto resolvido |
| O que posso fazer aqui? (HU-12) | `iam.efetivas().sobre(p, r)` | `Principal`, `Resource` | `Map<String, Boolean>`, uma entrada por permissão do catálogo |
| Quem pode isto? (HU-10) | `iam.consultas().quemPode(perm, r)` | `Permission`, `Resource` | `Resultado`: `principais` (quem pode agora) e `viaPapel` (quem chegaria a poder assumindo um papel), **separados** |
| Sobre o que posso agir? (HU-11) | `iam.consultas().ondePosso(u, perm)` | `User`, `Permission` | `ResourceConstraint`: vira `Predicate<Resource>` em `PredicateRenderer.render(c, iam.contexto())` ou texto SQL em `SqlWhereRenderer.render(c, sqlMapping)` |

Também existem:

- `iam.consultas().filtrar(u, perm, candidatos)`: aplica o filtro e **confirma cada
  sobrevivente com o motor**;
- `iam.papeis().assumir(p, papel)`: devolve uma `Session`, ou `null` se a política de
  confiança do papel não alcançar quem pediu. Use `podeAssumir` quando o motivo importar.

### Garantias

- **Nega por padrão.** Uma negação explícita vence qualquer concessão. Sem nenhuma das
  duas, a resposta é negar.
- **Principal nulo** é negação padrão ("nenhum usuário autenticado"), sem exceção.
- **Uma permissão só vale sobre um recurso do tipo dela.**
- **As consultas reversas nunca escondem acesso.** A poda devolve um superconjunto e o
  motor decide (ADR-003). Uma chave sem tradução para SQL vira `1=1`.
- **`Decisao.getSid()` é para quem administra.** Repassá-lo num 403 entrega a política
  a quem foi barrado.

## O que a aplicação implementa (`poo.iam.spi`)

| Interface | Métodos | Obrigatória? |
|---|---|---|
| `AttributeProvider` | `ResourceType tipo()` · `Map<String, List<String>> atributosDe(Resource)` | sim, se as condições falarem do recurso |
| `ActionCatalog` | `Collection<Permission> todas()` · `semAlvo()` | só para "o que posso fazer aqui?" |
| `PrincipalDirectory` | `usuarios()` · `grupos()` · `papeis()` | só para as consultas reversas |
| `SqlMapping` | `igual(chave, valor)` · `contem(chave, valor)` · `compara(chave, op, valor)` | só se o filtro for para o banco |
| `ResourcePolicyProvider` | `Policy politicaDe(Resource)` | só para compartilhar pelo recurso (HU-07) |
| `PolicyListener` | `politicaMudou(alvo, mudanca, permissao)` | não (HU-15) |
| `PolicyRepository` | `porNome(nome)` · `todas()` | não; há uma em memória e outra lida de documento |

Além delas, os tipos de domínio implementam `Resource` (`getType`, `getId` e,
opcionalmente, `getPai`), `Action` e `ResourceType`. Por serem interfaces, um `enum` ou
um `record` da aplicação já servem (HU-02).

## O documento de política (HU-14)

Faz o papel do modelo de dados: é o formato em que a política sai do código. A
biblioteca lê e escreve `Map`/`List`/`String`, e a aplicação usa o leitor de JSON que
já tiver.

```json
{ "politicas": [ {
    "nome": "Professor",
    "statements": [ {
      "sid": "ALLOW:LISTAR_TURMAS:TURMA",
      "effect": "ALLOW",
      "action": "LISTAR_TURMAS",
      "resource": "TURMA",
      "condition": { "Igual": { "turma:professorId": ["${principal:id}"] } }
    } ] } ] }
```

| Campo | Valores |
|---|---|
| `effect` | `ALLOW` · `DENY` |
| `action` | `*` · `EDITAR_*` · `EDITAR_POST` |
| `resource` | `*` · `TURMA` · `TURMA/3` |
| `condition` | combinadores `TodasAs`, `AlgumaDas`, `Negacao`, `Nunca`. Operadores `Igual`, `Diferente`, `Parecido`, `Booleano`, `Nulo`, `Maior`, `MaiorOuIgual`, `Menor`, `MenorOuIgual`, `DataDepois`, `DataAntes`. Prefixos `ParaAlgumValor:`, `ParaTodoValor:`, `SeExistir:` |

O modelo de classes que esse documento descreve está em
[`backend/diagrama.puml`](../backend/diagrama.puml).

## Erros

A biblioteca lança só `IllegalArgumentException` e `IllegalStateException`, e sempre
com uma mensagem que diz o que veio:

| Situação | Exceção e mensagem |
|---|---|
| operador que não está no registro | `IllegalArgumentException: Operador desconhecido: X` |
| registrar um operador no `OperatorRegistry.padrao()`, que é compartilhado | `IllegalStateException`: construa um registro com `new OperatorRegistry()` |
| política sem `nome` | `IllegalArgumentException: Política sem nome: [...]` |
| cláusula sem `effect` ou `action` | `IllegalArgumentException: Cláusula sem effect ou action: {...}` |
| duas políticas com o mesmo nome no repositório | `IllegalArgumentException: Duas políticas com o nome X; a segunda apagaria a primeira` |
| `TodasAs`/`AlgumaDas` sem lista | `IllegalArgumentException: TodasAs e AlgumaDas esperam uma lista de condições` |
| condição `Opaca` num documento | `IllegalArgumentException`: condição opaca é código, não volta de documento |

Uma decisão negada **não é exceção**: é uma `Decisao`. Quem converte a negação em 403 é
a aplicação.
