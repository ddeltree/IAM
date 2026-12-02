# ADR-003 · O filtro nunca decide: ele só escolhe candidatos, e quem decide é o motor

**Status:** aceita · 04/09/2026 · commit `9adb0ad`, reforçada em `9b57c81`

## Contexto

"Quem pode isto?" (HU-10) e "sobre o que posso agir?" (HU-11) não podem avaliar a
política contra cada usuário ou cada linha do banco. Elas extraem da condição um
filtro, a "poda": um conjunto de ids ou um `WHERE`, que corta o universo antes de avaliar.
Se essa extração errar para menos, a consulta esconde acesso, e numa auditoria esse é
o pior sentido para errar.

## Decisão

A extração devolve sempre um **superconjunto**: diante do que não entende, ela devolve
"todos", e uma chave sem tradução para SQL vira `1=1`, nunca `1=0`. O motor avalia cada
sobrevivente. Assim, um erro no extrator custa desempenho e nunca acesso indevido.

O teste que sustenta isso é dirigido pela fonte da verdade:
`ConsultabilidadeTest` percorre todos os nomes de `OperatorRegistry.nomes()` e falha se
algum operador ficar de fora (regra registrada no `CLAUDE.md`).

## Consequências

- **+** curinga, padrão de recurso, operadores de ordem, política no recurso e papéis
  entraram sem que nenhuma consulta ficasse insegura
- **−** no pior caso a consulta varre tudo e o motor descarta um a um
- **−** exige teste em matriz completa. Uma amostra deixou passar o `Diferente`
  invertido (ver [`uso-de-ia.md`](../uso-de-ia.md))
