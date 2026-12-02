---
marp: true
theme: default
paginate: true
size: 16:9
title: IAM Core — Arquitetura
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

  /* ---- diagramas C4 ---- */
  .c4 { position: relative; width: 100%; height: 470px; font-size: 16px; line-height: 1.3; }
  .c4 .bx { position: absolute; border: 1.5px solid var(--tinta); border-radius: 4px; background: #fff; padding: 8px 12px; box-sizing: border-box; }
  .c4 .bx b { display: block; font-family: 'IBM Plex Sans Condensed', sans-serif; font-size: 18px; }
  .c4 .bx i { display: block; font-style: normal; font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; color: var(--apagado); margin: 1px 0 4px; }
  .c4 .bx.pessoa { border-radius: 22px; text-align: center; }
  .c4 .bx.foco { border-color: var(--caneta); border-width: 2px; }
  .c4 .bx.lib { border-style: dashed; border-color: var(--caneta); color: var(--caneta); }
  .c4 .bx.ext { background: var(--fundo-codigo); }
  .c4 .fronteira { position: absolute; border: 1.5px dashed var(--apagado); border-radius: 6px; box-sizing: border-box; }
  .c4 .fronteira > span { position: absolute; left: 10px; bottom: 6px; font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; color: var(--apagado); }
  .c4 svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .c4 svg line, .c4 svg path { stroke: var(--apagado); stroke-width: 1.4; fill: none; marker-end: url(#seta); }
  .c4 svg text { font-family: 'IBM Plex Mono', monospace; font-size: 12.5px; fill: var(--apagado); }
  .legenda { font-size: 15px; color: var(--apagado); }
  .adr td:first-child { font-family: 'IBM Plex Sans Condensed', sans-serif; font-weight: 600; width: 150px; color: var(--caneta); }
  .prompt { font-size: 15px; line-height: 1.45; white-space: pre-wrap; }
  /* ---- peças visuais ---- */
  .caixa { background: #fff; border: 1.5px solid var(--tinta); border-radius: 5px; padding: 10px 14px; font-size: 17px; line-height: 1.35; }
  .caixa > b { display: block; font-family: 'IBM Plex Sans Condensed', sans-serif; font-weight: 700; font-size: 20px; }
  .caixa > i { display: block; font-style: normal; font-family: 'IBM Plex Mono', monospace; font-size: 13px; color: var(--apagado); margin: 1px 0 5px; }
  .caixa.sis { border-color: var(--caneta); border-width: 2px; }
  .caixa.lib { border: 1.5px dashed var(--caneta); color: var(--caneta); margin-top: 10px; padding: 6px 12px; }
  .caixa.lib > b { font-size: 17px; }
  .flecha { flex: 0 0 92px; height: 2px; background: #59627a; margin: 0 14px 0 6px; position: relative; }
  .flecha::after { content: ''; position: absolute; right: -9px; top: -5px; border-left: 10px solid #59627a; border-top: 6px solid transparent; border-bottom: 6px solid transparent; }
  .flecha > span { position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%); font-family: 'IBM Plex Mono', monospace; font-size: 13px; color: var(--apagado); white-space: nowrap; }
  .flecha-v { width: 2px; height: 40px; background: #59627a; margin: 8px auto 16px; position: relative; }
  .flecha-v::after { content: ''; position: absolute; bottom: -9px; left: -5px; border-top: 10px solid #59627a; border-left: 6px solid transparent; border-right: 6px solid transparent; }
  .flecha-v > span { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); font-family: 'IBM Plex Mono', monospace; font-size: 13px; color: var(--apagado); white-space: nowrap; }
  .fluxo { display: flex; align-items: center; }
  .duo { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .diag { height: 200px; display: flex; flex-direction: column; justify-content: center; margin: 4px 0 12px; }

  .mapa { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
  .mapa h3 { color: var(--tinta); border-bottom: 1.5px solid var(--tinta); padding-bottom: 6px; margin-bottom: 10px; }
  .mapa .q { font-family: 'IBM Plex Sans Condensed', sans-serif; font-weight: 500; font-size: 21px; line-height: 1.25; color: var(--caneta); min-height: 2.6em; margin-bottom: 10px; }
  .hu { background: #fff; border: 1px solid var(--pauta); border-left: 6px solid; border-radius: 3px; padding: 5px 10px; margin-bottom: 7px; font-size: 16.5px; }
  .hu b { font-family: 'IBM Plex Mono', monospace; font-weight: 500; font-size: 13px; color: var(--apagado); margin-right: 7px; }
  .p0 { border-left-color: #1b2333; } .p1 { border-left-color: #2343b0; } .p2 { border-left-color: #8ea0dc; } .p3 { border-left-color: #cdd2db; }
  .prio { margin-top: 16px; font-size: 15px; color: var(--apagado); }
  .prio span { display: inline-flex; align-items: center; gap: 7px; margin-right: 20px; }
  .prio i { display: inline-block; width: 14px; height: 14px; border-radius: 2px; }

  .matriz th.c, .matriz td.pt { text-align: center; padding-right: 0; width: 92px; }
  .matriz td.pt { color: var(--caneta); font-size: 22px; line-height: 1; vertical-align: middle; }
  .matriz td.pt.v { color: #cdd2db; }
  .matriz td.porque { font-size: 17px; padding-left: 18px; }

  .sobe, .desce, .igual { font-family: 'IBM Plex Mono', monospace; font-weight: 600; margin-right: 6px; }
  .sobe { color: var(--sim); } .desce { color: var(--nao); } .igual { color: var(--apagado); }
  .pesa td { font-weight: 400; }

  .adr2 { display: grid; grid-template-columns: 1fr 1fr; gap: 26px 46px; }
  .cartao { border-top: 2px solid var(--tinta); padding-top: 10px; }
  .cartao.foco { border-top-color: var(--caneta); }
  .cartao h3 { color: var(--tinta); }
  .cartao.foco h3 { color: var(--caneta); }
  .cartao p { font-size: 19px; }

  .zoom { position: absolute; top: 24px; right: 64px; font-family: 'IBM Plex Mono', monospace; font-size: 14px; color: #a3a9b6; }
  .zoom b { color: var(--caneta); font-weight: 600; }

  .cadeia { display: grid; grid-template-columns: 1.15fr 56px 0.75fr 56px 1.15fr 56px 1.1fr; align-items: stretch; }
  .cadeia > * { margin-bottom: 18px; }
  .cadeia .flecha { margin: 0 14px 18px 4px; align-self: center; }
  .cadeia .caixa { font-size: 16.5px; display: block; }
  .cadeia .caixa > b { margin-top: 10px; }
  .cadeia .rt { font-family: 'IBM Plex Sans Condensed', sans-serif; font-weight: 600; font-size: 15px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--apagado); border-bottom: 1.5px solid var(--tinta); padding-bottom: 4px; }
  .cadeia .vazio { border: none; }

  .trilha { font-family: 'IBM Plex Mono', monospace; font-size: 19px; color: var(--apagado); }
  .trilha b { color: var(--tinta); font-weight: 500; }

---

<!--
  Renderize com:
  marp docs/entrega-arquitetura/slides.md --html --pdf --allow-local-files -o docs/entrega-arquitetura/slides.pdf
-->

<!-- _class: capa -->
<!-- _paginate: false -->

# IAM Core

## Projeto arquitetural: como as histórias de usuário viram decisões técnicas

<p class="trilha"><b>o sistema</b> → <b>atributos de qualidade</b> → <b>duas propostas</b> → <b>ADR</b> → <b>C4</b></p>

<p class="autores"><strong>José Davi Alexandre dos Santos</strong> &nbsp;·&nbsp; <strong>Davi Aloízio Lima Ribeiro</strong> &nbsp;·&nbsp; <strong>Wellington de Melo</strong></p>

---

<!-- header: O sistema -->

# IAM Core: quem pode o quê

## Um componente de autorização, inspirado no IAM da AWS, usado por duas aplicações

<div class="fluxo" style="margin-top: 6px">
<div class="caixa" style="flex: 0 0 240px"><b>Aplicação</b><i>classroom ou console</i>“A Ana pode editar o post 1?”</div>
<div class="flecha"><span>pergunta</span></div>
<div class="caixa sis" style="flex: 1"><b>IAM Core</b><i>[biblioteca]</i><span class="mono">ALLOW &nbsp;EDITAR_POST &nbsp;POST<br>se recurso:autorId = ${principal:id}</span><div class="nota" style="margin-top: 6px">post 1: autor = ana &nbsp;·&nbsp; quem pede: ana</div></div>
<div class="flecha"><span>responde</span></div>
<div class="caixa" style="flex: 0 0 190px; text-align: center"><b class="sim" style="font-size: 24px">PERMITIDO</b><i>para o Pedro, colega: NEGADO</i></div>
</div>

<p style="margin: 34px 0 12px">A regra é <strong>dado</strong>, e não um <code>if</code> no código. Por isso o mesmo motor também responde:</p>

<div class="cols-4">
<div class="caixa"><i>por que não?</i>Por que o Pedro não pode editar?</div>
<div class="caixa"><i>o que posso aqui?</i>Que botões mostrar à Ana no post?</div>
<div class="caixa"><i>quem pode?</i>Quem pode excluir o post 1?</div>
<div class="caixa"><i>onde posso?</i>Que turmas a Ana vê, já como <code>WHERE</code>?</div>
</div>

<p class="nota" style="margin-top: 20px"><strong>classroom</strong>: sala de aula, com regras fixas &nbsp;·&nbsp; <strong>console</strong>: editor de políticas, com vocabulário criado na tela</p>

---

# Dezesseis histórias, quatro grupos

## O que o sistema precisa fazer, resumido em uma pergunta por grupo

<div class="mapa">
<div><h3>Decidir</h3><p class="q">A Ana pode editar o post 1?</p>
<div class="hu p0"><b>HU-01</b>avaliar acesso</div>
<div class="hu p0"><b>HU-02</b>não acoplar ao domínio</div>
<div class="hu p0"><b>HU-03</b>regras declarativas</div>
<div class="hu p0"><b>HU-04</b>condições por atributo</div></div>
<div><h3>Organizar quem recebe</h3><p class="q">O que vale para todo professor?</p>
<div class="hu p1"><b>HU-05</b>herança por grupo</div>
<div class="hu p1"><b>HU-06</b>políticas reutilizáveis</div>
<div class="hu p1"><b>HU-07</b>política no recurso</div>
<div class="hu p1"><b>HU-08</b>papéis temporários</div></div>
<div><h3>Explicar e consultar</h3><p class="q">Quem pode excluir o post 1?</p>
<div class="hu p1"><b>HU-09</b>explicar a decisão</div>
<div class="hu p2"><b>HU-10</b>quem pode isto?</div>
<div class="hu p2"><b>HU-11</b>sobre o que posso agir?</div>
<div class="hu p2"><b>HU-12</b>o que posso aqui?</div></div>
<div><h3>Expressar e evoluir</h3><p class="q">Como mudar a regra sem recompilar?</p>
<div class="hu p2"><b>HU-13</b>curingas</div>
<div class="hu p2"><b>HU-14</b>política como documento</div>
<div class="hu p3"><b>HU-15</b>avisar mudanças</div>
<div class="hu p3"><b>HU-16</b>operadores próprios</div></div>
</div>

<p class="prio"><span><i style="background:#1b2333"></i>P0 · base</span><span><i style="background:#2343b0"></i>P1 · MVP</span><span><i style="background:#8ea0dc"></i>P2 · diferencial</span><span><i style="background:#cdd2db"></i>P3 · evolução</span></p>

---

<!-- header: 1 · Atributos -->

# O que mais pressiona o projeto

## Cada atributo, os grupos de histórias que o exigem, e por quê

<table class="matriz">
<tr><th>atributo</th><th class="c">decidir</th><th class="c">organizar</th><th class="c">explicar</th><th class="c">evoluir</th><th style="padding-left:18px">por quê</th></tr>
<tr><td><strong>Segurança</strong></td><td class="pt">●</td><td class="pt v">●</td><td class="pt">●</td><td class="pt v">●</td><td class="porque"><b>HU-01</b> nega por padrão; na <b>HU-10</b>, “quem pode?” só pode <em>reduzir</em> candidatos, e quem decide é sempre o motor.</td></tr>
<tr><td><strong>Manutenibilidade</strong></td><td class="pt">●</td><td class="pt v">●</td><td class="pt v">●</td><td class="pt">●</td><td class="porque"><b>HU-02</b>: o núcleo serve domínios que não conhece; <b>HU-16</b>: operador novo se registra sem editar o motor.</td></tr>
<tr><td><strong>Desempenho</strong></td><td class="pt v">●</td><td class="pt v">●</td><td class="pt">●</td><td class="pt v">●</td><td class="porque"><b>HU-11</b>: “sobre o que posso agir?” tem de virar <code>WHERE</code> no banco, e não uma varredura em memória.</td></tr>
<tr><td><strong>Auditabilidade</strong></td><td class="pt v">●</td><td class="pt">●</td><td class="pt">●</td><td class="pt v">●</td><td class="porque"><b>HU-09</b> explica a negação; <b>HU-08</b> e <b>HU-10</b> separam quem pode de quem chegaria a poder por um papel.</td></tr>
<tr><td><strong>Testabilidade</strong></td><td class="pt">●</td><td class="pt">●</td><td class="pt">●</td><td class="pt">●</td><td class="porque">Os critérios de aceitação de todas são executáveis: o motor tem de rodar em teste, sem infraestrutura.</td></tr>
</table>

---

<!-- header: 2 · Propostas com IA -->

# O prompt

## Ferramenta: Claude (Anthropic). Texto integral em `prompts.md`

<pre class="prompt"><code>Somos uma equipe de 3 estudantes, com prazo de uma disciplina, construindo o MVP de um
componente de autorização (IAM) inspirado no IAM da AWS, em Java. Ele precisa servir a duas
aplicações de domínios opostos: uma sala de aula (vocabulário fixo) e um console de IAM
(vocabulário criado em tempo de execução).

Histórias principais: HU-01 negar por padrão · HU-02 não acoplar ao domínio · HU-04 condições
sobre atributos · HU-09 explicar a negação · HU-10 quem pode isto? · HU-11 sobre o que posso
agir? (filtro que vira WHERE) · HU-14 política como documento · HU-16 operadores extensíveis

Proponha DUAS arquiteturas diferentes para o MVP. Para cada uma: descrição e blocos
principais; prós; contras; quais atributos de qualidade ela prioriza e quais sacrifica.

<strong>Não escolha entre elas nem recomende uma: a decisão é do grupo.</strong></code></pre>

---

# As duas propostas

## Resposta da IA, resumida; a íntegra está em <code>prompts.md</code>

<div class="cols">
<div>

### A · Biblioteca embutida

<div class="diag">
<div class="duo">
<div class="caixa sis"><b>Classroom API</b><div class="caixa lib"><b>iam-core</b></div></div>
<div class="caixa sis"><b>Console API</b><div class="caixa lib"><b>iam-core</b></div></div>
</div>
<p class="nota" style="margin-top: 10px">o motor roda dentro de cada aplicação</p>
</div>

<p><span class="sobe">+</span>decisão em memória · nada extra para operar · testes sem rede</p>
<p><span class="desce">−</span>uma política por aplicação, recarregada em cada uma · só JVM</p>

</div>
<div>

### B · Serviço central de decisão

<div class="diag">
<div class="duo"><div class="caixa"><b>Classroom API</b></div><div class="caixa"><b>Console API</b></div></div>
<div class="flecha-v"><span>HTTP, a cada decisão</span></div>
<div class="caixa sis" style="text-align: center"><b>Serviço IAM</b><i>política central · painel</i></div>
</div>

<p><span class="sobe">+</span>uma fonte de verdade · visão de todas as aplicações · qualquer linguagem</p>
<p><span class="desce">−</span>latência e ponto único de falha · filtro longe do banco · infraestrutura demais para o MVP</p>

</div>
</div>

---

# O que cada uma prioriza

## Em negrito, os cinco atributos que pressionam este projeto

| | A · biblioteca embutida | B · serviço central |
|---|---|---|
| **Desempenho** | <span class="sobe">▲</span>decisão em memória | <span class="desce">▼</span>uma ida à rede por decisão |
| **Manutenibilidade** | <span class="sobe">▲</span>núcleo sem dependências | <span class="desce">▼</span>API, contrato e clientes a manter |
| **Testabilidade** | <span class="sobe">▲</span>teste de unidade, sem rede | <span class="desce">▼</span>precisa do serviço de pé |
| **Segurança** | <span class="igual">=</span>nega por padrão | <span class="igual">=</span>nega por padrão |
| **Auditabilidade** | <span class="igual">=</span>explica cada decisão | <span class="igual">=</span>explica cada decisão |
| Disponibilidade | <span class="sobe">▲</span>nada remoto para cair | <span class="desce">▼</span>ponto único de falha |
| Visão central | <span class="desce">▼</span>uma política por aplicação | <span class="sobe">▲</span>uma fonte de verdade |
| Interoperabilidade | <span class="desce">▼</span>só JVM | <span class="sobe">▲</span>qualquer linguagem |

<p class="tese" style="font-size: 25px; margin-top: 14px">Nos atributos que o projeto exige, A empata ou vence. As vantagens de B estão onde nenhuma história pressiona.</p>

---

<!-- header: 3 · Decisão -->

# ADR-001 · Autorização como biblioteca embutida

## Status: aceita · 21/10/2026

<div class="adr2">
<div class="cartao"><h3>Contexto</h3><p>Três desenvolvedores e o prazo de uma disciplina. Duas aplicações de formas opostas usam o mesmo núcleo. A HU-02 proíbe acoplar ao domínio; a HU-11 quer o filtro no banco da aplicação.</p></div>
<div class="cartao foco"><h3>Decisão</h3><p><code>iam-core</code> é uma biblioteca Java com <strong>zero dependências</strong>. Cada aplicação monta o seu <code>Iam</code> pela <code>IamFactory</code> e se adapta pelas interfaces de <code>poo.iam.spi</code>.</p></div>
<div class="cartao"><h3>Alternativa descartada</h3><p><strong>Serviço central (B):</strong> latência em toda decisão, ponto único de falha e infraestrutura demais para o MVP. A visão central que ele daria não é pedida por nenhuma história.</p></div>
<div class="cartao"><h3>Consequências</h3><p><span class="sobe">+</span>decisão em memória · testes sem rede · <code>WHERE</code> ao lado do banco · reuso nas duas aplicações<br><span class="desce">−</span>política e recarga por aplicação · sem painel único · virar serviço exige uma camada HTTP em volta</p></div>
</div>

---

<!-- header: 4 · Modelo C4 -->

<div class="zoom"><b>Contexto</b> › Container › Componente › Código</div>

# C4 · Contexto

## Quem usa o quê. O IAM Core não aparece: ele mora dentro de cada sistema

<div class="c4">
<svg><defs><marker id="seta" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:#6b7385;stroke:none"/></marker></defs>
<line x1="120" y1="88" x2="250" y2="200"/>
<line x1="340" y1="88" x2="340" y2="198"/>
<line x1="560" y1="88" x2="430" y2="200"/>
<line x1="880" y1="88" x2="880" y2="198"/>
<text x="30" y="150">vê turmas, posta</text>
<text x="350" y="150">gerencia a turma</text>
<text x="505" y="165">modera</text>
<text x="890" y="150">monta e inspeciona políticas</text>
</svg>
<div class="bx pessoa" style="left:30px;top:20px;width:180px"><b>Aluno</b><i>[Pessoa]</i></div>
<div class="bx pessoa" style="left:250px;top:20px;width:180px"><b>Professor</b><i>[Pessoa]</i></div>
<div class="bx pessoa" style="left:470px;top:20px;width:180px"><b>Administrador</b><i>[Pessoa]</i></div>
<div class="bx pessoa" style="left:770px;top:20px;width:220px"><b>Admin. de segurança</b><i>[Pessoa]</i></div>
<div class="bx foco" style="left:170px;top:200px;width:340px;height:130px"><b>Classroom</b><i>[Sistema]</i>Sala de aula: turmas, posts, atividades. Decide o acesso com o IAM Core embutido.</div>
<div class="bx foco" style="left:710px;top:200px;width:340px;height:130px"><b>Console IAM</b><i>[Sistema]</i>Vocabulário, políticas e papéis criados na tela; simula e consulta decisões.</div>
</div>

<p class="legenda" style="margin-top:-90px">Os dois sistemas não se conhecem; o que compartilham é a biblioteca, não um serviço.</p>

---

<div class="zoom">Contexto › <b>Container</b> › Componente › Código</div>

# C4 · Container

## O núcleo aparece como biblioteca dentro de cada API

<div class="c4">
<svg><defs><marker id="seta2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:#6b7385;stroke:none"/></marker></defs>
<line x1="240" y1="100" x2="240" y2="150" style="marker-end:url(#seta2)"/>
<line x1="780" y1="100" x2="780" y2="150" style="marker-end:url(#seta2)"/>
<line x1="240" y1="380" x2="240" y2="405" style="marker-end:url(#seta2)"/>
<text x="250" y="130">JSON/HTTP · /api → :7000</text>
<text x="790" y="130">JSON/HTTP · /api → :7001</text>
</svg>
<div class="fronteira" style="left:0;top:0;width:500px;height:470px"><span>Classroom [Sistema]</span></div>
<div class="fronteira" style="left:540px;top:0;width:500px;height:400px"><span>Console IAM [Sistema]</span></div>
<div class="bx" style="left:60px;top:18px;width:360px;height:82px"><b>frontend</b><i>[Container: React + Vite · :5173]</i>telas de turmas, posts e permissões</div>
<div class="bx" style="left:600px;top:18px;width:360px;height:82px"><b>console-ui</b><i>[Container: React + Vite · :5174]</i>simulador, políticas, consultas</div>
<div class="bx foco" style="left:40px;top:150px;width:400px;height:230px"><b>Classroom API</b><i>[Container: Java 17 · Javalin · :7000]</i>controllers, domínio em memória, <code>SecurityContext</code>
<div class="bx lib" style="position:relative;margin-top:12px;left:0;top:0"><b>iam-core</b><i>[biblioteca · zero dependências]</i></div></div>
<div class="bx foco" style="left:580px;top:150px;width:400px;height:200px"><b>Console API</b><i>[Container: Java 17 · Javalin · :7001]</i>cenário mutável: vocabulário livre
<div class="bx lib" style="position:relative;margin-top:12px;left:0;top:0"><b>iam-core</b><i>[biblioteca · zero dependências]</i></div></div>
<div class="bx ext" style="left:60px;top:405px;width:360px;height:44px;padding-top:10px"><b style="font-size:16px">politica-padrao.json</b></div>
</div>

---

<div class="zoom">Contexto › Container › <b>Componente</b> › Código</div>

# C4 · Componente · Classroom API

## A fronteira entre aplicação e núcleo são as interfaces de `poo.iam.spi`

<div class="c4" style="height:440px">
<svg><defs><marker id="seta3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:#6b7385;stroke:none"/></marker></defs>
<line x1="150" y1="78" x2="150" y2="118" style="marker-end:url(#seta3)"/>
<line x1="150" y1="178" x2="150" y2="218" style="marker-end:url(#seta3)"/>
<line x1="300" y1="250" x2="568" y2="80" style="marker-end:url(#seta3)"/>
<line x1="300" y1="262" x2="568" y2="262" style="marker-end:url(#seta3)"/>
<line x1="300" y1="275" x2="568" y2="372" style="marker-end:url(#seta3)"/>
<line x1="300" y1="350" x2="568" y2="170" style="marker-end:url(#seta3)"/>
<text x="160" y="104">pede</text>
<text x="160" y="204">usa</text>
<text x="400" y="150">decide</text>
<text x="400" y="255">permissões em lote</text>
<text x="400" y="345">quem pode / onde posso</text>
<text x="310" y="385">implementam SPI</text>
</svg>
<div class="bx" style="left:0;top:20px;width:300px;height:58px"><b>Controllers</b><i>Turma, Post, Permissoes…</i></div>
<div class="bx" style="left:0;top:120px;width:300px;height:58px"><b>Utils.hasPermissionOrThrow</b><i>403 se o motor negar</i></div>
<div class="bx foco" style="left:0;top:220px;width:300px;height:70px"><b>SecurityContext</b><i>monta o Iam, carrega o JSON</i></div>
<div class="bx" style="left:0;top:310px;width:300px;height:125px"><b>Adaptadores</b><i>implementam a SPI</i><span class="mono">ClassroomAttributes<br>ClassroomPermission.CATALOGO<br>ClassroomSqlMapping</span></div>
<div class="fronteira" style="left:540px;top:0;width:500px;height:440px"><span>iam-core [biblioteca]</span></div>
<div class="bx lib" style="left:570px;top:40px;width:440px;height:62px"><b>AuthorizationEngine</b><i>isAllowed · avaliar · explicar</i></div>
<div class="bx lib" style="left:570px;top:140px;width:440px;height:62px"><b>ContextResolver</b><i>lê atributos via AttributeProvider</i></div>
<div class="bx lib" style="left:570px;top:232px;width:440px;height:62px"><b>EffectivePermissions</b><i>o que posso aqui, via ActionCatalog</i></div>
<div class="bx lib" style="left:570px;top:340px;width:440px;height:62px"><b>PolicyQuery</b><i>restrição → Predicate ou WHERE (SqlMapping)</i></div>
</div>

---

<div class="zoom">Contexto › Container › Componente › <b>Código</b></div>

# C4 · Código

## As classes centrais do núcleo. Completo em `backend/diagrama.puml`

<div class="c4" style="height:450px">
<svg><defs><marker id="seta4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:#6b7385;stroke:none"/></marker></defs>
<line x1="120" y1="160" x2="200" y2="96" style="marker-end:url(#seta4)"/>
<line x1="230" y1="160" x2="230" y2="98" style="marker-end:url(#seta4)"/>
<line x1="340" y1="160" x2="260" y2="96" style="marker-end:url(#seta4)"/>
<line x1="450" y1="160" x2="290" y2="90" style="marker-end:url(#seta4)"/>
<text x="300" y="130">implementam</text>
<line x1="230" y1="205" x2="230" y2="268" style="marker-end:url(#seta4)"/>
<text x="240" y="245">anexa · herdaDe()</text>
<line x1="355" y1="300" x2="540" y2="300" style="marker-end:url(#seta4)"/>
<text x="400" y="290">1..*</text>
<line x1="880" y1="98" x2="880" y2="268" style="marker-end:url(#seta4)"/>
<text x="890" y="190">produz</text>
<line x1="760" y1="60" x2="345" y2="60" style="marker-end:url(#seta4)"/>
<text x="470" y="50">percorre o grafo</text>
<line x1="760" y1="80" x2="660" y2="268" style="marker-end:url(#seta4)"/>
<text x="700" y="200">avalia</text>
</svg>
<div class="bx" style="left:110px;top:40px;width:240px;height:58px"><b>«interface» Principal</b><i>getStatements · herdaDe</i></div>
<div class="bx" style="left:40px;top:160px;width:470px;height:45px;padding-top:10px"><span class="mono">User &nbsp;·&nbsp; Group &nbsp;·&nbsp; Role &nbsp;·&nbsp; Session</span></div>
<div class="bx" style="left:110px;top:270px;width:245px;height:58px"><b>Policy</b><i>nome · imutável</i></div>
<div class="bx foco" style="left:540px;top:270px;width:250px;height:150px"><b>Statement</b><i>sid</i><span class="mono">Effect<br>ActionPattern<br>ResourcePattern<br>Condition</span></div>
<div class="bx foco" style="left:760px;top:40px;width:260px;height:58px"><b>AuthorizationEngine</b><i>avaliar(p, perm, r)</i></div>
<div class="bx" style="left:820px;top:270px;width:220px;height:100px"><b>Decisao</b><i>PERMITIDO<br>NEGAÇÃO EXPLÍCITA<br>NEGAÇÃO PADRÃO</i></div>
<div class="bx ext" style="left:40px;top:370px;width:470px;height:58px"><b>«interface» Resource</b><i>getType · getId · getPai — Turma e Post implementam</i></div>
</div>

---

<!-- header: Síntese -->

# Do requisito à decisão

## Três histórias, seguidas até o diagrama

<div class="cadeia">
<span class="rt">história</span><span></span><span class="rt">atributo</span><span></span><span class="rt">decisão</span><span></span><span class="rt">no C4</span>
<div class="caixa"><i>HU-11</i>“Sobre o que posso agir?” vira <code>WHERE</code></div><div class="flecha"></div><div class="caixa"><b>Desempenho</b></div><div class="flecha"></div><div class="caixa sis">o filtro é gerado ao lado do banco da própria aplicação</div><div class="flecha"></div><div class="caixa"><i>Componente</i><code>PolicyQuery</code> + <code>ClassroomSqlMapping</code></div>
<div class="caixa"><i>HU-02</i>Não acoplar ao domínio</div><div class="flecha"></div><div class="caixa"><b>Manutenibilidade</b></div><div class="flecha"></div><div class="caixa sis">núcleo sem dependências; cada aplicação se adapta pela SPI</div><div class="flecha"></div><div class="caixa"><i>Componente</i>a fronteira <code>poo.iam.spi</code></div>
<div class="caixa"><i>HU-09</i>Explicar a negação</div><div class="flecha"></div><div class="caixa"><b>Auditabilidade</b></div><div class="flecha"></div><div class="caixa sis">explicação local; sem painel central, custo aceito no ADR</div><div class="flecha"></div><div class="caixa"><i>Código</i><code>AuthorizationEngine</code> → <code>Decisao</code></div>
</div>
