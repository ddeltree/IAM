# Retrospectiva sobre o uso de IA · IAM Core

José Davi Alexandre dos Santos · Davi Aloízio Lima Ribeiro · Wellington de Melo — Tópicos em Sistemas de Informação, Prof. Patrick Brito, dezembro de 2026

O IAM Core é uma biblioteca Java de autorização, inspirada no IAM da AWS, embutida nos backends que a usam. O registro completo, com a tabela de interações, está em `docs/uso-de-ia.md`.

## 1. Ferramentas, planos e limites

**Claude Code** (modelos Claude Opus 5 e 5.5), agente que trabalha sobre o repositório: implementação, testes, mensagens de commit, as duas propostas de arquitetura, o pacote de contexto e os slides. Plano **pago**. Nenhum limite de uso atrapalhou. O limite que pesou foi outro: os prompts das sessões de agosto e setembro não foram guardados, e essa parte do registro teve de ser reconstruída a partir dos commits.

## 2. Critérios que a IA seguiu sozinha e os que precisaram ser pedidos

- **Sozinha:** escreveu os testes junto com cada capacidade; explicou o porquê de cada mudança no corpo do commit; manteve o núcleo sem dependências depois que isso virou regra do módulo.
- **Só com pedido explícito:** testar **todos** os casos de uma regra. O teste que dizia varrer "a matriz inteira" de operadores cobria um caso só (`Igual`); depois do erro 1, a cobertura completa virou regra no `CLAUDE.md`.

## 3. Três erros da IA, e como os percebemos

1. **"Quem pode?" devolvia o conjunto invertido.** Com uma regra do tipo `Diferente`, perguntado quem podia ler um arquivo, o motor dizia "Bruno e Carla" e a consulta respondia "ninguém": o extrator lia os valores da comparação e ignorava o operador. Percebemos auditando o teste que deveria pegar isso, e que testava um operador só. Hoje ele percorre os operadores pelo próprio registro (44 combinações) e falha se algum ficar de fora.
2. **Uma permissão sobre um objeto liberava criar.** Quem recebia uma regra presa a `ARQUIVO/a9` passava a poder criar arquivos, porque o pedido de criar não aponta objeto nenhum e o motor o deixava passar. Apareceu escrevendo os testes de alcance da regra.
3. **Uma permissão valia sobre recurso de outro tipo.** O `EDITAR_POST` irrestrito do administrador também valia sobre uma turma. Apareceu ao calcular as permissões efetivas, que percorrem o catálogo inteiro.

Houve um quarto: um laço infinito quando a corrente de pais de um recurso fecha um ciclo, pego por um teste com ciclo.

## 4. Onde o código divergiu da arquitetura, e a correção

O "núcleo genérico" importava pacotes do classroom, e ação e tipo de recurso eram enums fechados com os valores da sala de aula. Isso contrariava a HU-02 (o núcleo não depende do domínio de quem o usa). O acoplamento vinha do nosso código original, em que o IAM era um pacote do classroom, e a IA o manteve no primeiro commit. Corrigimos em dois passos: o vocabulário virou interface, e o núcleo virou um módulo Maven próprio. Agora é o compilador que impede o núcleo de importar uma aplicação.

## 5. Proporção do código

A divisão aceito / ajustado / reescrito não se recupera do histórico: os ajustes foram feitos dentro das sessões. O que medimos foi a **origem** de cada arquivo do núcleo, seguindo-o até o primeiro ancestral no git:

| nasceu no nosso código, sem IA | nosso código, refatorado com IA | extensões geradas com IA |
|---|---|---|
| 14% | 10% | 76% |

Contando como nosso só o tamanho que o núcleo tinha ao fim da refatoração, fica 9% · 3% · 88%. Nenhuma das contagens vê o que escrevemos à mão dentro das sessões, nem a autoria das decisões de projeto.

## 6. O que faríamos diferente

- **Guardar os prompts desde o primeiro dia**, para o registro não precisar ser reconstruído.
- **Medir a autoria pela origem do código, e não pelo `git blame`**: a primeira estimativa dava ~92% do núcleo à IA, porque a refatoração reescreve as linhas.
- **Escrever o guia de código e ligar o linter antes do código.** O Checkstyle, ligado no fim, pegou dois métodos prontos.
- **Pedir o teste de invariante já completo** ("um caso por operador do registro"), em vez de descobrir na auditoria que ele testava um só.
- **Pedidos menores**, uma capacidade por vez. Alguns commits juntaram várias, o que dificultou revisar e rastrear onde um erro entrou.

**A lição:** a IA escreve o teste que *ilustra* a regra; passamos a exigir o teste que a *sustenta*.
