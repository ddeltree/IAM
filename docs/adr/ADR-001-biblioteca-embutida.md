# ADR-001 · Autorização como biblioteca embutida

**Status:** aceita · 21/10/2026 · propostas comparadas em
[`entrega-arquitetura/prompts.md`](../entrega-arquitetura/prompts.md)

## Contexto

Três desenvolvedores e o prazo de uma disciplina. O mesmo núcleo precisa servir a
aplicações de formas opostas: uma com vocabulário fixo em enums (classroom) e outra
com vocabulário criado em tempo de execução (console). A HU-02 proíbe acoplar o núcleo
ao domínio, e a HU-11 quer o filtro "sobre o que posso agir?" ao lado do banco da
própria aplicação.

## Decisão

`iam-core` é uma biblioteca Java com **zero dependências de compilação**. Cada
aplicação monta o seu `Iam` pela `IamFactory` e se adapta pelas interfaces de
`poo.iam.spi`. A fronteira é garantida pelo Maven: o núcleo é um módulo que não
enxerga as aplicações.

## Alternativa descartada

**Serviço central de decisão (PDP via HTTP).** Traria latência em toda decisão, um
ponto único de falha e mais infraestrutura do que o MVP comporta. A vantagem dele, uma
visão central da política, não é pedida por nenhuma história.

## Consequências

- **+** decisão em memória · testes sem rede · `WHERE` gerado ao lado do banco ·
  o mesmo núcleo em duas aplicações sem coordenação entre elas
- **−** cada aplicação tem a sua política e a recarrega sozinha · não há painel
  único · só JVM · virar serviço exige uma camada HTTP em volta
