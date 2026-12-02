# Demonstração · 3 minutos

## Com o tour guiado (o normal)

```bash
cd console-ui && pnpm install    # só na primeira vez
pnpm tour                         # ou: pnpm tour --ato 4
```

O tour sobe o backend do console (:7001) e a interface (:5174) se não estiverem no ar,
reinicia o cenário e abre o navegador. Cada cartão explica um conceito e o tour faz os
cliques; quem apresenta só avança e comenta.

| Tecla | Faz |
|---|---|
| `→`, `Espaço`, `PageDown` (passador de slides) | avança |
| `←`, `PageUp` | refaz o ato atual |
| `R` | reinicia o cenário e volta ao começo |
| `H` | esconde ou mostra o cartão |

| Ato | Passos | Para quê |
|---|---|---|
| 0 | 4 | abertura: o vocabulário foi digitado, não programado; o mapa mostra a Ana herdando as regras dos grupos |
| 1 | 4 | Bruno é negado, e a tela mostra por quê (HU-01, HU-09) |
| 2 | 2 | a condição é um documento JSON (HU-04, HU-14) |
| 3 | 4 | quem pode, e o filtro que vira `WHERE` (HU-10, HU-11) |
| 4 | 3 | bônus: política no próprio recurso (HU-07) · `pnpm tour --ato 4` |
| 5 | 4 | bônus: assumir um papel (HU-08) · `pnpm tour --ato 5` |

Os atos 0 a 3 são a demonstração. Os bônus ficam para as perguntas ("e papéis?").
`TOUR_AUTO=1 pnpm tour` roda tudo sozinho, sem janela, e diz se algum passo falhou:
rode antes de entrar na sala.

## Sem o tour (plano B)

O [`ROTEIRO.md`](../../ROTEIRO.md) completo, cortado ao que cabe em 3 minutos. Política
no recurso e papéis ficam para as perguntas (passos 5 e 6 do roteiro completo).

```bash
cd backend && mvn install -DskipTests
mvn -pl console dependency:build-classpath -Dmdep.outputFile=cp.txt
java -cp "iam-core/target/classes:console/target/classes:$(cat console/cp.txt)" poo.console.Main
cd ../console-ui && pnpm install && pnpm dev     # http://localhost:5174
```

Na tela: **Reiniciar cenário**.

### 1. Uma decisão, e por que ela foi tomada · 75s · HU-01, HU-09

**Perguntar**, identidade **Bruno**: "Bruno pode `ESCREVER · BUCKET` em `BUCKET/relatorios`?" →
**Não pode**.

- Em **Por quê**, uma regra fala sobre escrever, vinda do grupo Escritores, e diz *condição não passou*.
- Logo abaixo, *O que a condição comparou*: `recurso:dono ana` = `principal:id bruno`.

Troque para **Ana**, mesma pergunta → **Pode**. A mesma regra agora aparece como
*decidiu*.

> "A mesma regra serve às duas. O que muda é o contexto, e é por isso que basta uma
> regra para todo mundo, em vez de uma linha por pessoa."

### 2. A condição é dado · 40s · HU-04, HU-14

**Políticas** → editar `DonoMandaNoSeu`. Aponte o painel à direita:

```json
{ "Igual": { "recurso:dono": ["${principal:id}"] } }
```

> "Isto não é um `if` compilado. É um documento: ele se guarda, se lê de volta e se
> inspeciona. É isso que torna possível a próxima tela."

### 3. As perguntas ao contrário · 65s · HU-10, HU-11

**Quem pode?**, identidade **Ana**.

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
