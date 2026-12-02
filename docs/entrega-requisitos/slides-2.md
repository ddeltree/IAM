---
marp: true
theme: default
paginate: true
size: 16:9
title: IAM Core
style: |
  @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=IBM+Plex+Sans+Condensed:wght@500;600;700&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap');

  :root {
    --papel: #fcfcfa;
    --tinta: #1b2333;
    --caneta: #2343b0;
    --margem: #d9483b;
    --pauta: #e4e8ef;
    --apagado: #6b7385;
    --sim: #1d7a4c;
    --nao: #b3261e;
    --fundo-codigo: #f1f3f7;
  }

  section {
    font-family: 'IBM Plex Sans', system-ui, sans-serif;
    font-size: 23px;
    line-height: 1.45;
    color: var(--tinta);
    background:
      linear-gradient(to right, transparent 92px, var(--margem) 92px, var(--margem) 93.5px, transparent 93.5px),
      var(--papel);
    padding: 58px 64px 52px 132px;
  }
  section:not(.capa) { place-content: flex-start !important; justify-content: flex-start !important; }
  section.capa { place-content: center !important; }

  /* o rótulo da parte mora na margem, como num caderno */
  header {
    left: 0; top: 0; width: 92px; height: 100%;
    padding: 0;
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    display: flex; align-items: center; justify-content: flex-end;
    padding-bottom: 64px; box-sizing: border-box;
    font-family: 'IBM Plex Sans Condensed', sans-serif;
    font-size: 15px; font-weight: 600;
    letter-spacing: 0.14em; text-transform: uppercase;
    color: var(--margem);
  }
  section::after {
    left: 0; right: auto; bottom: 26px; width: 92px; padding: 0;
    text-align: center;
    font-family: 'IBM Plex Mono', monospace; font-size: 14px;
    color: var(--apagado);
  }

  h1 {
    font-family: 'IBM Plex Sans Condensed', sans-serif;
    font-weight: 700; font-size: 44px; line-height: 1.08;
    letter-spacing: -0.01em;
    color: var(--tinta);
    margin: 0 0 6px;
  }
  h2 {
    font-family: 'IBM Plex Sans', sans-serif;
    font-weight: 400; font-size: 24px;
    color: var(--apagado);
    margin: 0 0 28px;
  }
  h3 {
    font-family: 'IBM Plex Sans Condensed', sans-serif;
    font-weight: 600; font-size: 21px;
    letter-spacing: 0.02em;
    color: var(--caneta);
    margin: 0 0 8px;
  }
  p { margin: 0 0 12px; }
  ul, ol { margin: 0 0 12px; padding-left: 1.1em; }
  li { margin-bottom: 5px; }
  li::marker { color: var(--apagado); }
  strong { font-weight: 600; color: var(--tinta); }
  em { font-style: italic; }

  code {
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.86em;
    background: var(--fundo-codigo);
    color: var(--tinta);
    padding: 1px 5px; border-radius: 3px;
  }
  pre {
    background: var(--fundo-codigo);
    border-left: 3px solid var(--caneta);
    border-radius: 0 4px 4px 0;
    padding: 14px 18px;
    margin: 0 0 14px;
    font-size: 17px; line-height: 1.5;
  }
  pre code { background: none; padding: 0; font-size: 1em; color: var(--tinta); }

  section table th, section table td { border: none; background: none; }
  table { border-collapse: collapse; font-size: 19px; margin: 0 0 12px; width: 100%; display: table; }
  th {
    text-align: left; font-weight: 600;
    font-family: 'IBM Plex Sans Condensed', sans-serif; font-size: 16px;
    letter-spacing: 0.06em; text-transform: uppercase;
    color: var(--apagado);
    background: none;
    border-bottom: 1.5px solid var(--tinta) !important;
    padding: 6px 12px 6px 0;
  }
  td { border-bottom: 1px solid var(--pauta) !important; padding: 7px 12px 7px 0; background: none; vertical-align: top; }
  tr { background: none !important; }

  /* ---- peças próprias ---- */
  .cols { display: grid; grid-template-columns: 1fr 1fr; gap: 44px; }
  .cols-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
  .cols-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 26px; }
  .wide-left { grid-template-columns: 1.35fr 1fr; }

  .nota { color: var(--apagado); font-size: 18px; }
  .rodape { position: absolute; left: 132px; right: 64px; bottom: 30px; color: var(--apagado); font-size: 16px; }
  .mono { font-family: 'IBM Plex Mono', monospace; font-size: 0.86em; }

  /* uma pergunta ao motor e o que ele respondeu */
  .pede { font-family: 'IBM Plex Mono', monospace; font-size: 18px; line-height: 1.7; margin: 0 0 14px; }
  .pede div { border-bottom: 1px solid var(--pauta); padding: 2px 0; display: flex; gap: 14px; }
  .pede .q { flex: 1; }
  .sim, .nao { font-family: 'IBM Plex Mono', monospace; font-weight: 600; letter-spacing: 0.02em; }
  .sim { color: var(--sim); }
  .nao { color: var(--nao); }

  /* a frase que a parte quer que fique */
  .tese {
    font-family: 'IBM Plex Sans Condensed', sans-serif;
    font-weight: 500; font-size: 32px; line-height: 1.25;
    color: var(--caneta);
    margin: 18px 0 22px;
    max-width: 30em;
  }

  .elenco td:first-child { font-weight: 600; width: 120px; }

  /* capa e fecho */
  section.capa { justify-content: center; }
  section.capa h1 { font-size: 92px; letter-spacing: -0.02em; margin-bottom: 10px; }
  section.capa h2 { font-size: 30px; color: var(--tinta); margin-bottom: 44px; }
  section.capa .pede { max-width: 760px; font-size: 20px; }
  section.capa .autores { margin-top: 40px; color: var(--apagado); font-size: 19px; }
  section.capa .autores strong { color: var(--tinta); font-weight: 500; }

  .grafo { display: flex; align-items: center; gap: 0; font-size: 20px; margin: 6px 0 14px; }
  .grafo .no { border: 1.5px solid var(--tinta); border-radius: 4px; padding: 6px 12px; background: #fff; white-space: nowrap; }
  .grafo .no.pol { border-style: dashed; border-color: var(--caneta); color: var(--caneta); }
  .grafo .seta { color: var(--apagado); font-size: 15px; padding: 0 10px; white-space: nowrap; font-family: 'IBM Plex Mono', monospace; }

  .quadro h3 { border-bottom: 1.5px solid var(--tinta); padding-bottom: 6px; margin-bottom: 10px; color: var(--tinta); }
  .quadro ul { list-style: none; padding: 0; font-size: 18.5px; }
  .quadro li { margin-bottom: 8px; }
  .quadro li b { font-family: 'IBM Plex Mono', monospace; font-weight: 500; font-size: 15px; color: var(--caneta); display: block; }
---

<!--
  Renderize com:
  marp docs/entrega-requisitos/slides-2.md --html --pdf --allow-local-files -o docs/entrega-requisitos/slides.pdf
-->

<!-- _class: capa -->
<!-- _paginate: false -->

# IAM Core

## Autorização declarativa com RBAC e ABAC: o processo de requisitos

<div class="pede">
<div><span class="q">Ana pode editar o post que ela escreveu?</span><span class="sim">PERMITIDO</span></div>
<div><span class="q">E o Pedro, colega de turma dela?</span><span class="nao">NEGADO</span></div>
<div><span class="q">Então quem pode?</span><span>Ana, ADMIN</span></div>
</div>

<p class="autores"><strong>José Davi Alexandre dos Santos</strong> &nbsp;·&nbsp; <strong>Davi Aloízio Lima Ribeiro</strong><br>Engenharia de Requisitos</p>

---

<!-- header: Contexto -->

# A regra mora em todo lugar

## Como uma sala de aula costuma decidir quem edita um post

<div class="cols">
<div>

### Espalhada pelo código

```java
// PostController
if (user.isAdmin() || post.getAutor() == user)
  editar(post);

// ComentarioController
if (user.isAdmin() || c.getAutor() == user) ...

// frontend
{post.autor.id === eu.id && <BotaoEditar/>}
```

A mesma regra, escrita três vezes. Para auditar, só lendo cada `if`.

</div>
<div>

### Escrita uma vez, como dado

```
ALLOW  EDITAR_POST  POST
  { "Igual": { "recurso:autorId":
               ["${principal:id}"] } }
```

O controller só pergunta:

```java
iam.motor().isAllowed(ana, EDITAR_POST, post)
```

E a mesma cláusula responde quem pode, sobre o que, e por que não.

</div>
</div>

---

# A turma que acompanha a apresentação

## Cada funcionalidade vai ser mostrada sobre estas cinco pessoas

<div class="cols wide-left">
<div>

<table class="elenco">
<tr><th>quem</th><th>o que é</th></tr>
<tr><td>Marta</td><td>professora responsável pela turma <strong>POO</strong></td></tr>
<tr><td>Paulo</td><td>professor, mas de outra turma</td></tr>
<tr><td>Ana</td><td>aluna matriculada em POO</td></tr>
<tr><td>Pedro</td><td>aluno matriculado em POO</td></tr>
<tr><td>ADMIN</td><td>a administração do sistema</td></tr>
</table>

</div>
<div>

### O recurso em jogo

O **post 1** da turma POO, “Dúvida no trabalho”, escrito pela Ana.

### A política

A que já vem com o `classroom`, em `politica-padrao.json`: três políticas nomeadas, **Professor** (24 cláusulas), **Aluno** (15) e **Administracao** (4).

<p class="nota">Toda resposta do motor nos próximos slides foi obtida rodando este cenário contra o código.</p>

</div>
</div>

---

<!-- header: 1 · Elicitação -->

# De onde vieram os requisitos

## Três fontes, todas no próprio repositório

<div class="cols-3">
<div>

### Código-fonte

Classes de domínio, o motor de decisão, as interfaces de integração (`poo.iam.spi`) e as consultas reversas.

</div>
<div>

### README

O propósito do módulo, o contrato com quem integra e o que ele **deliberadamente não faz**.

</div>
<div>

### Testes

Cenários executáveis. `QuemPodeTest` diz, por exemplo, que o professor exclui o post do aluno mas não o edita.

</div>
</div>

<p class="tese">Decidir se alguém pode é metade do trabalho. A outra metade é deixar o sistema ser perguntado: quem pode, sobre o que, e por que não.</p>

---

# As cinco perguntas

## O que o núcleo precisa saber responder, já na turma POO

| pergunta | chamada | na turma POO | resposta |
|---|---|---|---|
| Posso? | `motor().isAllowed` | Pedro edita o post 1? | <span class="nao">não</span> |
| Por que não? | `motor().explicar` | por que o Pedro não edita? | o autor é `ana`, ele é `pedro` |
| O que posso aqui? | `efetivas().sobre` | o que a Marta faz no post 1? | excluir sim, editar não |
| Quem pode isto? | `consultas().quemPode` | quem exclui o post 1? | Marta, Ana, ADMIN |
| Sobre o que posso agir? | `consultas().ondePosso` | que turmas a Ana lista? | as que têm `ana` matriculada |

<p class="nota">A terceira é a que a interface usa para decidir quais botões mostrar; a quarta é a que a auditoria usa.</p>

---

# Requisitos elicitados

## Quatro grupos

<div class="cols">
<div>

### Decisão e política
- negar por padrão
- cláusulas com efeito, ação, recurso e condição
- concessão e negação explícita
- curingas: `CRIAR_*`, `TURMA/*`

### Identidade e compartilhamento
- usuários, grupos, papéis e sessões
- herança de políticas pelo grafo de principais
- políticas nomeadas, reutilizáveis
- política anexada ao próprio recurso

</div>
<div>

### Atributos e contexto
- condições sobre quem pede: `principal:groups`
- sobre o recurso e seus pais: `turma:professorId`
- variáveis: `${principal:id}`
- dados da requisição e do instante

### Consultas e extensão
- quem pode, sobre o que, o que posso
- filtro em memória e em SQL
- explicação de decisões
- interfaces de integração e operadores próprios

</div>
</div>

---

<!-- header: 2 · Análise -->

# Quem fornece o quê

## O núcleo não sabe o que é uma turma

<div class="cols">
<div>

### A aplicação (`classroom`)

- **o vocabulário:** `EDITAR_POST`, `TURMA`, `POST`, como enums próprios
- **as entidades:** `Turma` e `Post` implementam `Resource`
- **os adaptadores:** como ler `turma:professorId` de uma turma; como a mesma chave vira `turma.professor_id` em SQL
- **a política:** um documento JSON

</div>
<div>

### O núcleo (`iam-core`)

- **decide:** `AuthorizationEngine`
- **guarda a regra:** `Statement`, `Policy`
- **monta o contexto:** `ContextResolver`
- **lista o que se pode:** `EffectivePermissions`
- **responde ao contrário:** `PolicyQuery`

<p class="nota" style="margin-top:18px">Dependências de compilação do núcleo: nenhuma.</p>

</div>
</div>

---

# Entidades do domínio

## Cada conceito do núcleo, e o que ele vira no classroom

| conceito | o que é | no classroom |
|---|---|---|
| **Principal** | quem pede: `User`, `Group`, `Role`, `Session` | Ana; o grupo Alunos |
| **Resource** | o alvo; só precisa de `getType()` e `getId()` | a turma POO; o post 1, cujo pai é a turma |
| **Permission** | o par ação + tipo de recurso | `EDITAR_POST · POST` |
| **Statement** | uma cláusula: efeito, ação, recurso, condição, sid | `ALLOW EDITAR_POST POST` *se for o autor* |
| **Policy** | conjunto nomeado e imutável de cláusulas | “Aluno”, anexada ao grupo Alunos |

---

# Uma cláusula, lida devagar

## “O autor pode editar o próprio post”

```
ALLOW            EDITAR_POST       POST
{ "Igual": { "recurso:autorId": ["${principal:id}"] } }
```

<div class="cols" style="margin-top: 8px">
<div>

- **efeito** `ALLOW`, concede
- **ação** `EDITAR_POST`; poderia ser `EDITAR_*`
- **recurso** qualquer `POST`; poderia ser `POST/1`
- **condição** o autor do post é quem pede

</div>
<div>

A variável faz uma cláusula servir a todos os alunos:

<div class="pede">
<div><span class="q">Ana · autorId=ana · id=ana</span><span class="sim">PASSA</span></div>
<div><span class="q">Pedro · autorId=ana · id=pedro</span><span class="nao">NÃO PASSA</span></div>
</div>

Sem ela, seria uma linha por aluno.

</div>
</div>

---

# Herança e composição

## A Ana não tem cláusula nenhuma, e ainda assim edita o post dela

<div class="grafo">
<span class="no">Ana</span><span class="seta">membro de →</span><span class="no">Alunos</span><span class="seta">anexa →</span><span class="no pol">política “Aluno” · 15 cláusulas</span>
</div>
<div class="grafo">
<span class="no">Marta</span><span class="seta">membro de →</span><span class="no">Professores</span><span class="seta">anexa →</span><span class="no pol">política “Professor” · 24 cláusulas</span>
</div>
<div class="grafo">
<span class="no">ADMIN</span><span class="seta">anexa →</span><span class="no pol">política “Administracao” · 4 cláusulas</span>
</div>

<div class="cols" style="margin-top: 22px">
<div>

- **grupo:** o usuário herda via `herdaDe()`
- **política nomeada:** anexada, não copiada; mudar “Professor” muda todos os professores
- **sessão:** herda de um papel enquanto dura
- **recurso:** pode ter política própria

</div>
<div>

<p class="tese" style="margin-top: 0; font-size: 27px">O motor não sabe o que é grupo, papel ou sessão. Ele percorre o grafo somando cláusulas.</p>

</div>
</div>

---

# A regra de decisão

## Negação explícita vence qualquer concessão. Sem nenhuma das duas, nega.

A política do ADMIN tem quatro cláusulas, e a primeira concede tudo:

```
ALLOW  *                  *
DENY   CRIAR_*            TURMA     a administração modera, não produz conteúdo
DENY   CRIAR_ALUNO        *
DENY   *MATRICULAR_ALUNO  *
```

<div class="pede">
<div><span class="q">ADMIN exclui o post 1</span><span class="sim">PERMITIDO</span><span class="nota">por ALLOW:*:*</span></div>
<div><span class="q">ADMIN cria um post na turma POO</span><span class="nao">NEGAÇÃO EXPLÍCITA</span><span class="nota">por DENY:CRIAR_*:TURMA</span></div>
<div><span class="q">Paulo vê a turma POO</span><span class="nao">NEGAÇÃO PADRÃO</span><span class="nota">nenhuma cláusula concede</span></div>
</div>

<p class="nota">Ordem de avaliação: política do principal → políticas herdadas → política do recurso.</p>

---

# A mesma permissão, condições diferentes

## A condição mora na concessão, e não na ação

<div class="cols wide-left">
<div>

| | editar post 1 | excluir post 1 |
|---|---|---|
| Ana, autora | <span class="sim">sim</span> | <span class="sim">sim</span> |
| Pedro, colega | <span class="nao">não</span> | <span class="nao">não</span> |
| Marta, professora | <span class="nao">não</span> | <span class="sim">sim</span> |
| Paulo, outra turma | <span class="nao">não</span> | <span class="nao">não</span> |
| ADMIN | <span class="sim">sim</span> | <span class="sim">sim</span> |

</div>
<div>

`EXCLUIR_POST` é uma ação só. O que muda é como cada grupo a recebe:

- **Alunos:** se for o autor
- **Professores:** se for o autor **ou** o professor responsável pela turma
- **ADMIN:** sem condição

A Marta modera a turma dela, mas não reescreve o que a Ana escreveu.

</div>
</div>

---

# Por que não?

## O Pedro recebeu 403 tentando editar o post 1

```
NEGACAO_PADRAO: nenhuma cláusula concede EDITAR_POST:POST a Pedro
  1 de 15 cláusulas falam sobre isso

  ALLOW:EDITAR_POST:POST  (Alunos)  — condição não passou

  contexto resolvido
    recurso:autorId = [ana]
    principal:id    = [pedro]
```

<div class="cols">
<div>

“Negado” sozinho não ajuda ninguém. A explicação diz que **existe** uma regra, de onde ela veio, e quais valores ela comparou.

</div>
<div>

<p class="nota">Isso é ferramenta de quem administra. O usuário final recebe só o 403: nomear a cláusula para ele seria vazar a política.</p>

</div>
</div>

---

# Quem pode isto?

## A pergunta da auditoria: quem consegue excluir o post 1?

<div class="pede" style="max-width: 900px">
<div><span class="q">podem agora</span><span>Marta, Ana, ADMIN</span></div>
<div><span class="q">chegariam a poder, assumindo o papel Monitoria</span><span>Paulo, ADMIN</span></div>
</div>

<div class="cols" style="margin-top: 18px">
<div>

### Separados de propósito

Paulo não pode excluir hoje, mas pode assumir a Monitoria quando precisar. Uma auditoria que junta as duas listas **superestima** o acesso; uma que esquece a segunda o **subestima**.

</div>
<div>

### Como responde

Uma poda escolhe candidatos pela política (no caso: autores, professores da turma, quem tem `*`), e o motor **avalia cada um**. A poda só economiza trabalho; quem decide continua sendo o motor.

</div>
</div>

<p class="rodape">O papel Monitoria não existe no classroom; foi montado sobre ele para este exemplo.</p>

---

# Sobre o que posso agir?

## Que turmas cada um vê na listagem — sem carregar todas

A resposta não é uma lista. É um **filtro**, derivado da política:

| quem | restrição | em SQL |
|---|---|---|
| Marta | `turma:professorId = marta` | `turma.professor_id = 'marta'` |
| Ana | `turma:alunoIds contém ana` | `EXISTS (SELECT 1 FROM matricula m` <br>`WHERE m.turma_id = turma.id AND m.aluno_id = 'ana')` |
| ADMIN | `tudo` | — |

<div class="cols" style="margin-top: 8px">
<div>

O mesmo objeto vira um `Predicate<Resource>` em memória ou uma cláusula `WHERE` no banco. Basta trocar o visitante.

</div>
<div>

<p class="nota">Chave sem tradução para SQL vira <code>1=1</code>, nunca <code>1=0</code>: um filtro que exclui por não entender esconderia acesso legítimo.</p>

</div>
</div>

---

# Compartilhar e assumir um papel

## Dois jeitos de dar acesso sem mexer na política de ninguém

<div class="cols">
<div>

### Política no recurso

A turma POO convida o Paulo para assistir:

```
TURMA/1   ALLOW VER_TURMA
          { "Igual": { "principal:id": ["paulo"] } }
```

<div class="pede">
<div><span class="q">Paulo vê a turma POO</span><span class="sim">PERMITIDO</span></div>
</div>

Origem da decisão: `TURMA/1`. A política do Paulo continua vazia.

</div>
<div>

### Papel e sessão

Paulo confia na Monitoria e a assume:

<div class="pede">
<div><span class="q">Paulo exclui o post 1</span><span class="nao">NEGADO</span></div>
<div><span class="q">Paulo como Monitoria</span><span class="sim">PERMITIDO</span></div>
<div><span class="q">Ana assume a Monitoria</span><span class="nao">NEGADO</span></div>
</div>

Sob a sessão, `principal:id` é o da sessão e `sessao:origem = paulo`. Por isso “o autor pode editar” deixa de valer: quem age é o papel, não a pessoa.

</div>
</div>

---

# A garantia das consultas

<p class="tese">A extração de restrição só escolhe candidatos. O motor avalia cada sobrevivente. Um erro no extrator custa desempenho, nunca acesso indevido.</p>

<div class="cols">
<div>

### Como se sustenta

`ConsultabilidadeTest` compara poda e varredura completa em **todos** os operadores de condição. A lista vem de `OperatorRegistry.nomes()`, então um operador novo sem caso de teste quebra o teste.

</div>
<div>

### Por que todos

O teste antigo dizia varrer “a matriz inteira” e varria só `Igual`. Foi no `Diferente` que a poda devolveu o conjunto invertido. No console, perguntado quem lia um arquivo, o motor dizia “Bruno e Carla” e a consulta dizia “ninguém”.

</div>
</div>

---

<!-- header: 3 · Documentação -->

# Das cláusulas às histórias de usuário

## Cada HU tem narrativa, critérios testáveis e o lugar do código onde se cumpre

<div class="cols">
<div>

### Estrutura

- código e título
- *como … quero … para que …*
- critérios de aceitação testáveis
- prioridade e dependências
- rastreabilidade até o código

</div>
<div>

### Exemplo: HU-04, condições por atributo

*Como* administrador de segurança, *quero* escrever regras como “o autor pode editar o próprio post”, *para que* uma mesma permissão tenha restrições diferentes para principais diferentes.

<p class="nota">Critério: variáveis como <code>${principal:id}</code> e <code>${recurso:autorId}</code> são resolvidas no contexto da requisição.</p>

</div>
</div>

---

# Dezesseis histórias, em quatro prioridades

<div class="cols-4 quadro" style="margin-top: 10px">
<div>

### P0 · base

<ul>
<li><b>HU-01</b>avaliar acesso básico</li>
<li><b>HU-02</b>principais e recursos como interfaces abertas</li>
<li><b>HU-03</b>cláusulas declarativas</li>
<li><b>HU-04</b>condições por atributo</li>
</ul>

</div>
<div>

### P1 · MVP

<ul>
<li><b>HU-05</b>herança via grupos</li>
<li><b>HU-06</b>políticas nomeadas</li>
<li><b>HU-07</b>política no recurso</li>
<li><b>HU-08</b>papéis e sessões</li>
<li><b>HU-09</b>explicar decisões</li>
</ul>

</div>
<div>

### P2 · diferencial

<ul>
<li><b>HU-10</b>quem pode isto?</li>
<li><b>HU-11</b>sobre o que posso agir?</li>
<li><b>HU-12</b>o que posso fazer aqui?</li>
<li><b>HU-13</b>curingas</li>
<li><b>HU-14</b>políticas como documento</li>
</ul>

</div>
<div>

### P3 · evolução

<ul>
<li><b>HU-15</b>notificar mudanças</li>
<li><b>HU-16</b>operadores próprios</li>
</ul>

<p class="nota">Melhoram operação e abertura; não bloqueiam o produto.</p>

</div>
</div>

<p class="nota" style="margin-top: 8px">Sem P0 não existe motor nem política. P1 é o mínimo para o classroom funcionar com três perfis.</p>

---

# Rastreabilidade

## Da história ao código que a cumpre

| HU | evidência no código | no classroom |
|---|---|---|
| HU-01 | `AuthorizationEngine.avaliar()` | todo controller pergunta antes de agir |
| HU-03 | `Statement` | as 43 cláusulas de `politica-padrao.json` |
| HU-04 | `Condition`, `ContextResolver` | `recurso:autorId`, `turma:professorId` |
| HU-05 | `User`, `Group`, `MembershipManager` | grupos Professores e Alunos |
| HU-07 | `ResourcePolicyProvider`, `PoliticaNoRecursoTest` | a turma convidando o Paulo |
| HU-08 | `Role`, `Session`, `SessionBroker` | o papel Monitoria |
| HU-10 | `PolicyQuery.quemPode()` | `QuemPodeTest` |
| HU-11 | `ResourceConstraint`, `SqlWhereRenderer` | `OndePossoTest`, `ClassroomSqlMapping` |

---

<!-- header: 4 · Validação -->

# Critérios que podem falhar

## Um requisito só contava como refinado se houvesse um teste capaz de invalidá-lo

<div class="cols">
<div>

### Antes

“O professor modera os posts da turma.”

Modera como? Edita? Apaga? E o post de outra turma?

</div>
<div>

### Depois

*Dado* o post da Ana na turma da Marta,
*então* a Marta **exclui** e **não edita**;
*e* a Ana edita e exclui.

```
noPostDoAlunoOProfessorExcluiMasNaoEdita
```

</div>
</div>

<p class="nota">A versão vaga não tinha como estar errada. A refinada falha se alguém der à Marta permissão de editar o texto da Ana.</p>

---

# Testes como especificação

## Cada um responde a uma pergunta que alguém faria sobre o sistema

| teste | pergunta que ele responde |
|---|---|
| `ExemploDeAdaptacaoTest` | dá para adaptar outro domínio só com as interfaces de integração? |
| `PermissoesEfetivasTest` | o professor exclui o post do aluno mas não edita? |
| `PoliticaDoAdminTest` | o ADMIN modera tudo mas não cria conteúdo nem matricula? |
| `QuemPodeTest` | poda e varredura completa chegam ao mesmo conjunto? |
| `ConsultabilidadeTest` | isso vale para todo operador de condição? |
| `PapelESessaoTest` | papel só vale sob sessão, e fica separado do acesso direto? |
| `PoliticaNoRecursoTest` | o recurso compartilhado aparece nas consultas reversas? |

---

# INVEST, aplicado a uma história

## HU-04: condições baseadas em atributos

| | critério | como a HU-04 atende |
|---|---|---|
| **I** | independente | não depende de interface; testa-se direto no motor |
| **N** | negociável | os operadores de ordem e data poderiam ficar para depois |
| **V** | valiosa | sem ela, “o autor pode editar” exige um `if` no controller |
| **E** | estimável | onze operadores, três prefixos: escopo contado |
| **S** | pequena | cabe numa sprint |
| **T** | testável | Ana passa, Pedro não passa; `CondicoesTest` |

---

# O que o núcleo deliberadamente não faz

## Cada limite tem um motivo, e o motivo está escrito

| não faz | por quê |
|---|---|
| política de sessão restritiva | o motor soma; uma política de sessão aqui ampliaria em vez de restringir |
| juntar quem pode com quem chegaria a poder | Paulo-via-Monitoria fica num mapa à parte, senão a auditoria superestima |
| persistir | `PolicyRepository` é a costura; o meio é escolha da aplicação |
| nomear a cláusula no 403 | quem recebe o 403 não deve ler a política |

---

<!-- header: "" -->
<!-- _class: capa -->
<!-- _paginate: false -->

# IAM Core

## 16 histórias priorizadas, rastreáveis até o código e verificadas por testes

<div class="pede">
<div><span class="q">Ana edita o próprio post</span><span class="sim">PERMITIDO</span></div>
<div><span class="q">Pedro edita o post da Ana</span><span class="nao">NEGADO</span></div>
<div><span class="q">quem exclui o post 1</span><span>Marta, Ana, ADMIN</span></div>
<div><span class="q">que turmas a Ana vê</span><span class="mono">turma:alunoIds contém ana</span></div>
</div>

<p class="autores"><strong>José Davi Alexandre dos Santos</strong> &nbsp;·&nbsp; <strong>Davi Aloízio Lima Ribeiro</strong></p>
