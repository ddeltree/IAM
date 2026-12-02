# Interação com IA — propostas de arquitetura

Ferramenta: Claude (Anthropic), via Claude Code. Data: 21/10/2026.

## Prompt

```
Contexto: somos uma equipe de 3 estudantes, com prazo de uma disciplina, construindo
o MVP de um componente de autorização (IAM) inspirado no IAM da AWS, em Java.
Ele precisa servir a duas aplicações de domínios opostos: uma sala de aula
(vocabulário fixo em enums) e um console de IAM (vocabulário criado em tempo de
execução).

Histórias de usuário principais:
- HU-01 avaliar acesso, negando por padrão
- HU-02 principais e recursos como interfaces abertas, sem acoplar ao domínio
- HU-04 condições sobre atributos do principal, do recurso e do contexto
- HU-09 explicar por que um acesso foi negado
- HU-10 "quem pode isto?" e HU-11 "sobre o que posso agir?" (filtro que vira WHERE)
- HU-14 políticas como documento, sem recompilar
- HU-16 operadores de condição extensíveis

Tarefa: proponha DUAS arquiteturas diferentes para o MVP. Para cada uma, dê:
1. descrição em 3-4 linhas e os blocos principais;
2. prós;
3. contras;
4. quais atributos de qualidade ela prioriza e quais sacrifica.

Não escolha entre elas nem recomende uma: a decisão é do grupo.
```

## Resposta (integral)

### Proposta A — Biblioteca embutida

O componente é um módulo Java (`iam-core`) sem dependências externas, incluído em
cada aplicação. Cada aplicação monta a sua instância do motor e a alimenta por
interfaces de integração (como ler atributos do recurso, onde estão os usuários,
como uma chave vira SQL). A política é um documento JSON carregado na subida.

- **Prós:** decisão em memória, sem salto de rede; nenhum processo extra para
  operar; testes de unidade sem infraestrutura; o filtro "sobre o que posso agir"
  é renderizado em SQL ao lado do banco da própria aplicação; cada aplicação
  adapta o próprio domínio sem coordenação.
- **Contras:** cada aplicação tem a sua cópia da política — não há visão central
  nem auditoria unificada; mudar a política exige recarregar cada aplicação;
  fica restrito a clientes na JVM; versões da biblioteca podem divergir entre
  aplicações.
- **Prioriza:** desempenho, disponibilidade (não há dependência remota),
  manutenibilidade e testabilidade. **Sacrifica:** governança central e
  interoperabilidade entre linguagens.

### Proposta B — Serviço central de decisão

Um serviço próprio (Policy Decision Point) com API HTTP, no estilo OPA ou AWS
IAM. As aplicações enviam `principal + ação + recurso + atributos` e recebem a
decisão. A política mora num repositório central, com painel de administração.

- **Prós:** uma única fonte de verdade para a política; auditoria e "quem pode
  isto?" sobre todas as aplicações de uma vez; clientes em qualquer linguagem;
  política muda sem reiniciar as aplicações.
- **Contras:** latência de rede em toda decisão (um listar com N itens vira N
  chamadas ou exige lote); o serviço vira ponto único de falha; atributos do
  recurso precisam viajar na requisição ou o serviço precisa ler o banco de cada
  aplicação; "sobre o que posso agir?" fica longe do banco onde o WHERE seria
  executado; mais infraestrutura (deploy, autenticação entre serviços, cache)
  do que um MVP de 3 pessoas costuma comportar.
- **Prioriza:** consistência, auditabilidade centralizada e interoperabilidade.
  **Sacrifica:** desempenho, disponibilidade e simplicidade de operação.
