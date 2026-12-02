# Demonstração · 3 minutos

O [`ROTEIRO.md`](../../ROTEIRO.md) completo, cortado ao que cabe em 3 minutos.
Política no recurso e papéis saem da demonstração e ficam para as perguntas (passos 5
e 6 do roteiro completo). O linter, os testes e o `pom.xml` sem dependências já estão
nos slides.

## Antes de entrar na sala

```bash
cd backend && mvn install -DskipTests
mvn -pl console dependency:build-classpath -Dmdep.outputFile=cp.txt
java -cp "iam-core/target/classes:console/target/classes:$(cat console/cp.txt)" poo.console.Main
cd ../console-ui && pnpm install && pnpm dev     # http://localhost:5174
```

Na tela: **Reiniciar cenário**.

## 1. Uma decisão, e por que ela foi tomada · 75s · HU-01, HU-09

**Simulador**, identidade **Bruno**, `ESCREVER · BUCKET` sobre `BUCKET/relatorios` →
**Negado**.

- Uma cláusula fala sobre escrever, vinda do grupo Escritores, e diz *condição não passou*.
- No contexto resolvido: `recurso:dono = [ana]` contra `principal:id = [bruno]`.

Troque para **Ana**, mesma pergunta → **Permitido**. A mesma cláusula agora aparece como
*decidiu*.

> "A mesma regra serve às duas. O que muda é o contexto, e é por isso que basta uma
> regra para todo mundo, em vez de uma linha por pessoa."

## 2. A condição é dado · 40s · HU-04, HU-14

**Políticas** → editar `DonoMandaNoSeu`. Aponte o painel à direita:

```json
{ "Igual": { "recurso:dono": ["${principal:id}"] } }
```

> "Isto não é um `if` compilado. É um documento: ele se guarda, se lê de volta e se
> inspeciona. É isso que torna possível a próxima tela."

## 3. As perguntas ao contrário · 65s · HU-10, HU-11

**Consultas**, identidade **Ana**.

- **Quem pode** `LER · BUCKET` sobre `BUCKET/relatorios`: agora, **Ana**. Assumindo um
  papel, **Auditor → Ana, Bruno, Carla**. As duas respostas vêm separadas de propósito.
- **Sobre o que posso agir** com `ESCREVER · BUCKET`: `recurso:dono = ana`, e o mesmo
  filtro em SQL: `WHERE recurso.dono = 'ana'`.

> "Ele não devolveu uma lista, devolveu o filtro. O mesmo objeto vira predicado em
> memória ou `WHERE` no banco."

## Se algo der errado

| Sintoma | O que fazer |
|---|---|
| a tela não carrega | o backend do console está de pé na 7001? |
| um resultado estranho | **Reiniciar cenário**, no topo à direita |
| "não existe recurso X" | o seletor de recurso filtra pelo tipo da permissão escolhida |
