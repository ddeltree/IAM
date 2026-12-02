# ADR-002 · A condição é dado, não código

**Status:** aceita · 29/08/2026 · commit `423a666`

## Contexto

A primeira versão expressava "o autor pode editar" como uma lambda
(`Predicate<Contexto>`). Uma lambda só se executa: não se serializa (HU-14), não diz
por que falhou (HU-09) e não se deixa inverter para responder "quem pode isto?" (HU-10)
nem "sobre o que posso agir?" (HU-11).

## Decisão

A condição é uma **árvore**: `Comparacao` nas folhas e `TodasAs`, `AlgumaDas` e
`Negacao` como combinadores (Composite). Quem precisa de outra leitura da árvore
escreve um `ConditionVisitor`, sem editar os nós. Os operadores (`Igual`, `Diferente`,
`Maior`...) ficam num `OperatorRegistry`, e acrescentar um é registrá-lo (HU-16).

```json
{ "Igual": { "recurso:autorId": ["${principal:id}"] } }
```

As variáveis `${principal:id}` são o que permite uma cláusula servir a todos os
usuários.

## Consequências

- **+** a mesma árvore é avaliada, serializada (`ConditionDocument`), explicada
  (`explicar`) e reduzida a filtro (`ResourceConstraintExtractor`), que vira predicado
  ou `WHERE`
- **−** a `CondicaoOpaca`, uma lambda ainda aceita como escape, não volta de documento
  nem se deixa consultar
- **−** cada operador novo precisa da peça de restrição correspondente para que as
  consultas continuem podando. Sem ela, a consulta cai em "todos", o que é correto mas
  lento (ver ADR-003)
