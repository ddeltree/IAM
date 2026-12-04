---
marp: true
theme: default
paginate: true
size: 16:9
title: IAM Core — Da arquitetura ao protótipo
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

  /* ---- peças do modelo da disciplina ---- */
  .tempo { position: absolute; top: 30px; right: 64px; font-family: 'IBM Plex Mono', monospace; font-size: 15px; font-weight: 600; color: var(--caneta); border: 1.5px solid var(--caneta); border-radius: 999px; padding: 3px 14px; background: #fff; }
  .faixa { position: absolute; left: 132px; right: 64px; bottom: 34px; background: var(--tinta); color: var(--papel); font-family: 'IBM Plex Sans Condensed', sans-serif; font-weight: 600; font-size: 22px; line-height: 1.3; padding: 13px 22px; border-radius: 4px; }
  .faixa code { background: rgba(255,255,255,.14); color: var(--papel); }
  section.capa .disciplina { font-family: 'IBM Plex Sans Condensed', sans-serif; font-weight: 600; font-size: 16px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--margem); margin-bottom: 22px; }
  .pendente { background: #fff1b8; color: #6b4e00; padding: 0 5px; border-radius: 2px; font-style: normal; }

  .roteiro .linha { display: grid; grid-template-columns: 110px 1fr 260px; align-items: baseline; border-bottom: 1px solid var(--pauta); padding: 10px 0; font-size: 23px; }
  .roteiro .min { font-family: 'IBM Plex Mono', monospace; font-weight: 600; font-size: 20px; color: var(--caneta); }
  .roteiro .quem { color: var(--apagado); font-size: 19px; text-align: right; }

  .itens .item { display: grid; grid-template-columns: 58px 330px 1fr; align-items: center; border-bottom: 1px solid var(--pauta); padding: 11px 0; }
  .itens .n { width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid var(--caneta); color: var(--caneta); font-family: 'IBM Plex Mono', monospace; font-weight: 600; font-size: 17px; display: flex; align-items: center; justify-content: center; }
  .itens .t { font-family: 'IBM Plex Sans Condensed', sans-serif; font-weight: 600; font-size: 23px; }
  .itens .d { font-size: 18.5px; color: var(--tinta); }
  .itens .d code { font-size: 0.82em; }

  .escuro { background: var(--tinta); color: var(--papel); border-radius: 5px; padding: 16px 20px; font-family: 'IBM Plex Mono', monospace; font-size: 13.5px; line-height: 1.5; }
  .escuro .r { display: block; font-family: 'IBM Plex Sans Condensed', sans-serif; font-weight: 600; font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase; color: #f08a7e; margin: 9px 0 1px; }
  .escuro .r:first-child { margin-top: 0; }

  .pct { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; text-align: center; }
  .pct div { border: 1.5px solid var(--tinta); border-radius: 5px; padding: 6px 0 8px; background: #fff; }
  .pct b { display: block; font-family: 'IBM Plex Sans Condensed', sans-serif; font-size: 34px; color: var(--caneta); }
  .pct span { color: var(--apagado); font-size: 17px; }

  .erros td { font-size: 16.5px; line-height: 1.35; padding: 8px 14px 8px 0; }
  .erros td:first-child { font-family: 'IBM Plex Sans Condensed', sans-serif; font-weight: 600; font-size: 17px; width: 120px; color: var(--caneta); }

  .perguntas td { font-size: 17px; padding: 6px 12px 6px 0; vertical-align: middle; }
  .perguntas td:first-child { font-family: 'IBM Plex Sans Condensed', sans-serif; font-weight: 600; font-size: 19px; width: 150px; }
  .perguntas td:nth-child(2) code { font-size: 14.5px; }
  .perguntas td:last-child { font-family: 'IBM Plex Mono', monospace; font-size: 14.5px; }

  .fecho li { font-size: 22px; margin-bottom: 16px; }
  .fecho li b { font-family: 'IBM Plex Sans Condensed', sans-serif; color: var(--caneta); }
---

<!--
  Renderize com:
  marp docs/entrega-prototipo/slides.md --html --pdf --allow-local-files -o docs/entrega-prototipo/slides.pdf

-->

<!-- _class: capa -->
<!-- _paginate: false -->

<p class="disciplina">Tópicos em Sistemas de Informação · Da arquitetura ao protótipo</p>

# IAM Core

## Uma biblioteca Java que decide quem pode o quê, para embutir em qualquer backend

<div class="pede">
<div><span class="q">ana &nbsp;&nbsp;· EDITAR_POST · POST/1</span><span class="sim">PERMITIDO</span></div>
<div><span class="q">pedro · EDITAR_POST · POST/1</span><span class="nao">NEGADO</span></div>
</div>

<p class="autores"><strong>José Davi Alexandre dos Santos</strong> &nbsp;·&nbsp; <strong>Davi Aloízio Lima Ribeiro</strong> &nbsp;·&nbsp; <strong>Wellington de Melo</strong><br>Prof. Patrick Brito &nbsp;·&nbsp; 04/12/2026</p>

<!--
Quem abre: Davi Aloízio. Uma frase só: "Nosso projeto é uma biblioteca de autorização: ela decide quem pode fazer o quê dentro de um sistema."
-->

---

<!-- header: Roteiro -->

# Roteiro e divisão de tempo

## Total: 15 minutos · os três apresentam

<div class="roteiro">
<div class="linha"><span class="min">2 min</span><span>O sistema: o problema, um exemplo e as histórias</span><span class="quem">Davi Aloízio</span></div>
<div class="linha"><span class="min">2,5 min</span><span>Arquitetura: as decisões e o C4</span><span class="quem">José Davi</span></div>
<div class="linha"><span class="min">5 min</span><span>Tutorial de uso da biblioteca e as funcionalidades no console</span><span class="quem">José Davi</span></div>
<div class="linha"><span class="min">2,5 min</span><span>Como construímos com IA: contexto, guia, qualidade e uso</span><span class="quem">Wellington</span></div>
<div class="linha"><span class="min">2 min</span><span>Retrospectiva: os erros da IA</span><span class="quem">Davi Aloízio</span></div>
<div class="linha"><span class="min">1 min</span><span>Encerramento e perguntas</span><span class="quem">José Davi</span></div>
</div>

<!--
Não leia a tabela. Diga: "Vamos mostrar o que o sistema faz, como ele é construído, ele funcionando, e como usamos IA para construí-lo."
-->

---

<!-- header: O sistema -->

<div class="tempo">2 min</div>

# Problema e escopo do protótipo

## O protótipo é uma biblioteca: quem a usa é quem escreve o backend

<div class="cols">
<div class="cartao">

### Problema e usuários

<p>Regra de acesso costuma virar <code>if</code> espalhado pelos controllers. Assim ela não se explica, não se audita e não responde <em>“quem pode isto?”</em>.</p>

<p>Aqui a regra é <strong>dado</strong>: uma política que um motor avalia e explica, e que responde também ao contrário: <em>quem pode isto?</em></p>

<p><strong>Quem usa:</strong> o desenvolvedor que embute a biblioteca no backend, e o administrador que escreve e audita a política.</p>

</div>
<div class="cartao">

### Histórias do escopo

<div class="hu p0"><b>HU-01</b>avaliar acesso, negando por padrão</div>
<div class="hu p0"><b>HU-02</b>não acoplar ao domínio de quem usa</div>
<div class="hu p0"><b>HU-04</b>condições sobre atributos</div>
<div class="hu p1"><b>HU-09</b>explicar por que foi negado</div>
<div class="hu p2"><b>HU-11</b>“sobre o que posso agir?” vira <code>WHERE</code></div>
<p class="nota" style="margin-top: 10px">P0 base · P1 MVP · P2 diferencial. As 16 histórias estão em <code>/docs</code>.</p>

</div>
</div>

<div class="faixa">O protótipo é o <code>iam-core</code>: cerca de 5 mil linhas Java e zero dependências de compilação.</div>

<!--
Autorização é decidir se alguém PODE fazer algo. Não é login: login (autenticação) é saber QUEM é a pessoa.
O problema: na maioria dos sistemas essa regra vira um if no controller, do tipo "se é admin ou é o autor, deixa". Espalhada pelo código, ninguém consegue responder "quem pode apagar este post?" sem ler tudo.
A proposta: a regra vira dado (uma política) e um motor avalia.
Quem usa: o desenvolvedor que coloca a biblioteca no backend dele, e quem administra as regras.
As cinco histórias: decidir (HU-01), não depender do domínio (HU-02), condições (HU-04), explicar a negação (HU-09), virar WHERE (HU-11).
Se perguntarem "por que biblioteca e não um sistema?": é um componente que outros sistemas usam. Por isso existem duas aplicações de exemplo.
-->

---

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

<!--
Leia da esquerda para a direita. A aplicação pergunta: "a Ana pode editar o post 1?".
A regra diz: ALLOW (permite) EDITAR_POST sobre POST, SE o autor do post for quem está pedindo. ${principal:id} é uma variável: vira o id de quem pede.
O post 1 é da Ana, então PERMITIDO. O Pedro pede a mesma coisa e recebe NEGADO, porque não é o autor. Uma regra só serve para todo mundo.
Toda regra tem 4 campos, como no IAM da AWS: efeito (ALLOW ou DENY), ação, recurso e condição.
Como decide: se alguma regra DENY casar, nega (a negação explícita vence tudo). Senão, se alguma ALLOW casar, permite. Se nenhuma casar, nega (negação padrão).
Como a regra é dado e não um if, o motor responde mais quatro perguntas: os cartões de baixo. Elas voltam no slide da API e na demonstração.
-->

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

<!--
As 16 histórias de usuário, em quatro grupos, cada grupo resumido numa pergunta. A cor é a prioridade (P0 base, P1 MVP, P2 diferencial, P3 evolução).
Não leia todas. Aponte um exemplo por grupo:
Decidir: HU-01, a pergunta do slide anterior.
Organizar quem recebe: grupos (todo professor recebe as regras do grupo Professor) e papéis temporários (alguém "veste" um papel por um tempo).
Explicar e consultar: as quatro perguntas extras do slide anterior.
Expressar e evoluir: curingas (EDITAR_* vale para todas as ações de editar), política como documento JSON, operadores novos.
-->

---

<!-- header: Arquitetura -->

<div class="tempo">2,5 min</div>

# Projeto arquitetural

## Três decisões, e o que elas desenham nos próximos slides

<div class="adr2" style="grid-template-columns: repeat(3, 1fr); gap: 26px 36px">
<div class="cartao foco"><h3>ADR-001 · Biblioteca embutida</h3><p>Zero dependências de compilação. Cada aplicação monta o seu <code>Iam</code> e se adapta pela <code>spi</code>. Descartado: um serviço central, com latência em toda decisão e ponto único de falha.</p></div>
<div class="cartao"><h3>ADR-002 · A condição é dado</h3><p>A condição é uma árvore de objetos (E, OU, NÃO, comparações), e não uma função. Por isso a mesma regra se avalia, vira JSON, se explica e vira <code>WHERE</code>.</p></div>
<div class="cartao"><h3>ADR-003 · O filtro nunca decide</h3><p>“Quem pode?” e “onde posso?” primeiro descartam quem certamente não pode; o motor confirma cada candidato. Se o filtro errar, fica lento, mas nunca libera acesso.</p></div>
</div>

<div class="cols" style="margin-top: 22px">
<div><h3>Camadas</h3><p style="font-size: 19px">Fachada → motor → condição. As consultas ficam por cima do motor, e a <code>spi</code> fica na fronteira com a aplicação.</p></div>
<div><h3>Stack</h3><p style="font-size: 19px">Java 17 · Maven · JUnit 5 · Checkstyle. A íntegra dos ADRs está em <code>docs/adr/</code>.</p></div>
</div>

<div class="faixa">O compilador garante a fronteira: o núcleo é um módulo que não importa nada de fora.</div>

<!--
Quem apresenta daqui até o fim da demonstração: José Davi.
ADR (Architecture Decision Record) é o registro de uma decisão: contexto, decisão, alternativa descartada e consequências. A íntegra está em docs/adr/.
ADR-001: a autorização roda DENTRO de cada aplicação, como biblioteca, e não como um serviço separado na rede. Pedimos à IA duas propostas e o grupo escolheu. Ganho: sem atraso de rede, e testa sem subir nada. Custo: cada aplicação tem a sua cópia da política.
ADR-002: a condição é uma árvore de objetos, e não uma função. Uma função só dá para executar. Uma árvore dá para salvar em JSON, explicar ("comparei ana com bruno") e traduzir para SQL.
ADR-003: "quem pode?" e "onde posso?" primeiro descartam rápido quem certamente não pode; depois o motor decide cada candidato. Se o filtro errar, fica lento, nunca libera acesso.
Camadas: a fachada (Iam) chama o motor, o motor avalia condições, as consultas usam o motor, e a spi é o que a aplicação implementa.
Zero dependências: o pom.xml do núcleo só tem o JUnit, que é para teste.
-->

---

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

<!--
C4 é um jeito de desenhar arquitetura em quatro níveis de zoom: contexto, container, componente e código. Os próximos quatro slides vão do mais aberto ao mais fechado (trilha no canto superior).
Contexto: as pessoas e os sistemas. Aluno, professor e administrador usam o Classroom; o administrador de segurança usa o Console.
O IAM Core não aparece aqui: ele não é um sistema separado, mora dentro de cada um (é a ADR-001).
-->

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

<!--
Container é algo que roda: um frontend, uma API, um arquivo de dados.
Cada sistema tem um frontend React e uma API Java. O iam-core aparece pontilhado DENTRO de cada API: é a biblioteca.
As duas APIs não se falam e não sabem uma da outra. O classroom lê a política de um arquivo JSON.
-->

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

<!--
Agora dentro da API do classroom.
Os controllers pedem permissão por Utils.hasPermissionOrThrow, que responde 403 se o motor negar. O SecurityContext monta o Iam e carrega a política do JSON.
Os adaptadores são o que o classroom precisou escrever para o núcleo entender o domínio dele: como ler os atributos de uma turma ou de um post, a lista de ações que existem, e como uma chave vira coluna SQL. São as interfaces do pacote spi.
À direita, as partes do núcleo que ele usa: o motor, o leitor de atributos, as permissões efetivas e as consultas.
-->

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

<!--
O último zoom: as classes principais do núcleo.
Principal é quem pede: usuário, grupo, papel ou sessão. Ele tem políticas, e uma política (Policy) tem cláusulas (Statement) com os quatro campos do exemplo: efeito, ação, recurso e condição.
O AuthorizationEngine percorre o principal e tudo de que ele herda (os grupos, por exemplo), avalia as cláusulas e produz uma Decisao: PERMITIDO, NEGAÇÃO EXPLÍCITA (um DENY casou) ou NEGAÇÃO PADRÃO (ninguém concedeu).
Resource é uma interface: as classes da aplicação a implementam (Turma, Post). É assim que o núcleo não depende do domínio (HU-02).
-->

---

<!-- header: Tutorial -->

<div class="tempo">5 min</div>

# Tutorial · 1 a 3: ensinar o seu domínio à biblioteca

## Um repositório de arquivos, do zero. Os trechos vêm de um teste do projeto

<div class="cols wide-left">
<div>

```java
// 1. o vocabulário é seu: interfaces, não enums da biblioteca
enum Acao implements Action { LER, ESCREVER, APAGAR }
enum Tipo implements ResourceType { ARQUIVO }

// 2. seus objetos viram recursos
record Arquivo(String id, String donoId) implements Resource {
  public ResourceType getType() { return Tipo.ARQUIVO; }
  public String getId() { return id; }
}

// 3. como a biblioteca lê um arquivo
AttributeProvider atributos = new AttributeProvider() {
  public ResourceType tipo() { return Tipo.ARQUIVO; }
  public Map<String, List<String>> atributosDe(Resource r) {
    return Map.of("donoId", List.of(((Arquivo) r).donoId()));
  }
};
```

</div>
<div>

<div style="display: grid; gap: 12px">
<div class="caixa"><i>0 · dependência</i><code>poo:iam-core</code>, um módulo Maven que só importa <code>java.*</code>.</div>
<div class="caixa"><i>1 · vocabulário</i>Ações e tipos são do sistema que usa. A biblioteca não sabe o que é um arquivo.</div>
<div class="caixa"><i>2 · recurso</i>Qualquer objeto, com tipo e id.</div>
<div class="caixa"><i>3 · atributos</i>O que as regras podem ler dele: aqui, o dono. É a única interface obrigatória.</div>
</div>

</div>
</div>

<!--
Combinado com o professor: a demonstração é um tutorial de uso da biblioteca.
Este é o caminho de quem quer usar o IAM Core no seu sistema. O exemplo é um repositório de arquivos, que não é nem o classroom nem o console.
Passo 0: a biblioteca é um módulo Maven sem nenhuma dependência.
Passo 1: o vocabulário. Ações e tipos de recurso são do sistema que usa; a biblioteca só pede que implementem as interfaces Action e ResourceType.
Passo 2: qualquer objeto vira um recurso, bastando dizer o tipo e o id.
Passo 3: o AttributeProvider diz o que as regras podem ler do recurso. Aqui, o dono do arquivo.
Este código é teste: ExemploDeAdaptacaoTest. Se a API mudar, o tutorial quebra no mvn test em vez de ficar desatualizado.
-->

---

<!-- header: Tutorial -->

# Tutorial · 4 e 5: escrever a regra e montar

## A política é um documento. A montagem é uma linha por peça que o sistema quiser ligar

<div class="cols">
<div>

```json
{ "nome": "Colaborador", "statements": [
  { "effect": "ALLOW", "action": "*",
    "resource": "ARQUIVO",
    "condition": { "Igual":
      { "recurso:donoId": ["${principal:id}"] } } },
  { "effect": "ALLOW", "action": "LER",
    "resource": "ARQUIVO" } ] }
```

<p class="nota">4 · O dono faz tudo; qualquer um lê. Uma regra só serve a todo mundo, por causa da variável <code>${principal:id}</code>.</p>

</div>
<div>

```java
// 4. carregar e anexar a um grupo
var politicas = PolicyRepository.deDocumento(doc);
equipe.anexar(politicas.porNome("Colaborador"));

// 5. montar
var iam = IamFactory.novo()
    .atributos(atributos)
    .catalogo(...)    // opcional
    .principais(...)  // opcional
    .construir();

iam.motor().isAllowed(ana, ESCREVER, daAna);   // true
iam.motor().isAllowed(ana, ESCREVER, doBruno); // false
```

</div>
</div>

<div class="faixa">Nenhum <code>if</code> de permissão no sistema: ele pergunta, e a biblioteca responde.</div>

<!--
Passo 4: a regra é um documento, no formato da AWS. Ela diz: em arquivos, quem é o dono pode tudo; ler é para todos. A variável principal:id é trocada por quem pede, e por isso uma regra só serve para todo mundo.
A política é anexada a um grupo; Ana e Bruno estão nele.
Passo 5: o IamFactory monta o componente. Só os atributos são obrigatórios; o catálogo e o diretório de principais são para as consultas ao contrário.
Daí em diante o sistema só pergunta. O próximo slide mostra as cinco perguntas que ele pode fazer.
-->

---

<!-- header: Tutorial -->

# Tutorial · 6: as cinco perguntas

## O que um sistema pergunta à biblioteca, com respostas reais do cenário da demonstração

<table class="perguntas">
<tr><th>pergunta</th><th>chamada</th><th>responde</th></tr>
<tr><td>posso?</td><td><code>motor().isAllowed(bruno, escrever, relatorios)</code></td><td class="nao">false</td></tr>
<tr><td>por que não?</td><td><code>motor().explicar(bruno, escrever, relatorios)</code></td><td>recurso:dono=[ana] × principal:id=[bruno]</td></tr>
<tr><td>o que posso aqui?</td><td><code>efetivas().sobre(ana, relatorios)</code></td><td>LER, ESCREVER, APAGAR, COMPARTILHAR: true</td></tr>
<tr><td>quem pode?</td><td><code>consultas().quemPode(ler, relatorios)</code></td><td>Ana · via papel Auditor: Ana, Bruno, Carla</td></tr>
<tr><td>onde posso?</td><td><code>consultas().ondePosso(ana, escrever)</code></td><td>WHERE recurso.dono = 'ana'</td></tr>
</table>

<div class="cols-4" style="margin-top: 6px">
<div class="caixa"><i>nega por padrão</i>Sem concessão, a resposta é não.</div>
<div class="caixa"><i>erro diz o que veio</i><code>Operador desconhecido: X</code></div>
<div class="caixa"><i>na dúvida, inclui</i>Um filtro nunca esconde quem pode.</div>
<div class="caixa"><i>separado</i>Quem pode agora ≠ quem poderia, assumindo um papel.</div>
</div>

<div class="faixa">As consultas só pré-filtram; quem decide cada caso é sempre o motor.</div>

<!--
Esta tabela é o que um backend chama. O exemplo agora é o cenário da demonstração: um serviço de arquivos com Ana, Bruno e Carla; o bucket relatorios é da Ana.
posso? Bruno escrever: false.
por que não? A regra exige que o dono do recurso seja quem pede, e o motor mostra o que comparou: ana com bruno.
o que posso aqui? Um mapa ação para sim ou não, para a tela decidir que botões mostrar.
quem pode? Agora, só a Ana; assumindo o papel Auditor, os três. Separado de propósito: "quem pode" e "quem poderia" são perguntas diferentes.
onde posso? Devolve um filtro, que vira WHERE no banco.
As respostas são reais: foram tiradas do console rodando.
-->

---

<!-- header: Demonstração -->

# As funcionalidades, no console

## O console é uma aplicação da biblioteca: cada tela é uma das perguntas, rodando local

<div class="itens">
<div class="item"><span class="n">1</span><span class="t">HU-01 · HU-09</span><span class="d">Perguntar: o Bruno não escreve no bucket da Ana, e a tela mostra os valores que a condição comparou</span></div>
<div class="item"><span class="n">2</span><span class="t">HU-04 · HU-14</span><span class="d">Políticas: a condição é um documento JSON, não um <code>if</code></span></div>
<div class="item"><span class="n">3</span><span class="t">HU-10 · HU-11</span><span class="d">Quem pode?: quem pode ler, e o filtro que vira <code>WHERE</code></span></div>
<div class="item"><span class="n">+</span><span class="t">HU-07 · HU-08</span><span class="d">se perguntarem: política no próprio recurso, e assumir um papel</span></div>
</div>

<div class="faixa">Um tour guiado conduz o console: <code>pnpm tour</code>, em <code>console-ui/</code>.</div>

<!--
Rode o tour: cd console-ui && pnpm tour. Ele sobe o backend e a interface se não estiverem no ar, reinicia o cenário e abre o navegador.
Cada cartão explica um conceito; o tour faz os cliques. Você só avança e comenta.
Teclas: seta direita, espaço ou PageDown avançam (passador de slides funciona). Seta esquerda refaz o ato. R recomeça. H esconde o cartão.
Atos 0 a 3 são a demonstração (3 minutos). Atos 4 e 5 são bônus, para perguntas: pnpm tour --ato 4 (política no recurso) ou --ato 5 (papel).
Se o tour falhar: siga o roteiro manual em docs/entrega-prototipo/roteiro-demo.md.
-->

---

<!-- header: Contexto para a IA -->

<div class="tempo">2,5 min</div>

# Pacote de contexto em <code>/docs</code>

<div class="itens" style="margin-top: 22px">
<div class="item"><span class="n">1</span><span class="t">Histórias de usuário</span><span class="d">16, de P0 a P3, com critérios de aceite · <code>entrega-requisitos/</code></span></div>
<div class="item"><span class="n">2</span><span class="t">ADRs e C4</span><span class="d">três decisões em <code>adr/</code> · C4 nos quatro níveis</span></div>
<div class="item"><span class="n">3</span><span class="t">Contrato da biblioteca</span><span class="d">o que a aplicação chama, o que implementa e que erros recebe · <code>contrato-da-lib.md</code></span></div>
<div class="item"><span class="n">4</span><span class="t">Modelo de dados</span><span class="d">o documento de política em JSON e o diagrama de classes · <code>diagrama.puml</code></span></div>
<div class="item"><span class="n">5</span><span class="t">Uso de IA</span><span class="d">ferramentas, métricas do git e os erros · <code>uso-de-ia.md</code></span></div>
</div>

<div class="faixa">O exemplo de integração é um teste: se o contrato mudar, o build quebra.</div>

<!--
Quem apresenta daqui até "Como usamos a IA": Wellington.
Pacote de contexto é o que entregamos à IA, e a qualquer pessoa, para trabalhar sem precisar perguntar: histórias, decisões, contrato da biblioteca, modelo de dados e o registro de uso de IA. Tudo em /docs.
O exemplo de integração (ExemploDeAdaptacaoTest) é um teste: se alguém mudar a API e esquecer o exemplo, o build quebra.
-->

---

<!-- header: Instrução à IA -->

# Guia de código e prompts

<div class="cols" style="margin-top: 22px">
<div class="cartao">

### Guia de código · <code>CLAUDE.md</code>

Lido pela IA no início de cada sessão. As regras:

- teste que varre um conjunto de tipos varre o conjunto **inteiro**, com a lista vinda da fonte da verdade
- quando o linter quebra o build, **refatore**; os limites só mudam por decisão do grupo
- o núcleo não ganha dependência de compilação

<p class="nota"><strong>Linter:</strong> Checkstyle em <code>mvn validate</code>, antes de compilar.</p>

</div>
<div class="escuro"><span class="r">Contexto</span>Somos 3 estudantes, com prazo de uma disciplina, construindo o MVP de um componente de autorização inspirado no IAM da AWS, em Java. Ele serve a duas aplicações de domínios opostos. Histórias: HU-01, 02, 04, 09, 10, 11, 14, 16.<span class="r">Tarefa</span>Proponha DUAS arquiteturas diferentes para o MVP.<span class="r">Critérios</span>Para cada uma: que atributos de qualidade prioriza e quais sacrifica.<span class="r">Restrições</span>Não escolha entre elas nem recomende uma: a decisão é do grupo.<span class="r">Saída</span>Descrição em 3–4 linhas e blocos principais; prós; contras; atributos.</div>
</div>

<div class="faixa">Prompt estruturado: contexto, tarefa, critérios, restrições e saída.</div>

<!--
O CLAUDE.md é o arquivo que o Claude Code lê no começo de cada sessão: as regras da casa.
Três regras. Um: um teste que diz cobrir todos os casos tem de pegar a lista do próprio código, e não de uma lista escrita à mão; essa regra nasceu de um erro real (está no slide de erros). Dois: se o linter reclamar, refatore em vez de afrouxar o limite. Três: o núcleo não ganha dependência.
À direita, um prompt real, com as cinco partes que o professor pede: contexto, tarefa, critérios, restrições e saída. A restrição importante: a IA não podia escolher a arquitetura; a decisão foi nossa.
-->

---

<!-- header: Qualidade -->

# Qualidade do código

<div class="cols" style="margin-top: 22px">
<div class="cartao">

### Linter

<p style="font-size: 18px">Checkstyle, em <code>mvn validate</code>: violação quebra o build.</p>
<p class="mono" style="font-size: 14.5px; line-height: 1.6">método ≤ 30 linhas<br>complexidade ciclomática ≤ 10<br>NPath ≤ 100 · if aninhado ≤ 2<br>parâmetros ≤ 5 · arquivo ≤ 300</p>
<p style="font-size: 18px">Ao entrar, achou <strong>2 métodos</strong>. Refatorados com os testes verdes: <strong class="sim">0 violações</strong>.</p>

</div>
<div class="cartao">

### Testes

<p style="font-size: 18px"><strong>59 no núcleo</strong> (174 com as duas aplicações), todos verdes.</p>
<p style="font-size: 18px">Os de invariante varrem a matriz inteira: <code>ConsultabilidadeTest</code> percorre todo operador registrado e falha se faltar um.</p>

</div>
</div>

<div class="faixa">Nenhum trecho entra se ninguém do grupo consegue explicá-lo.</div>

<!--
Linter é um programa que verifica o código sem executá-lo. Usamos o Checkstyle, com limites de tamanho e de complexidade. Complexidade ciclomática é o número de caminhos possíveis dentro de um método; 10 é o limite clássico.
Ele roda antes de compilar: se algum limite for violado, o build falha. Quando ligamos, ele achou 2 métodos grandes; dividimos os dois e os testes continuaram passando.
Testes: 59 no núcleo, 174 contando as duas aplicações. Os mais importantes verificam uma regra sobre TODOS os operadores, e não só sobre um exemplo.
-->

---

<!-- header: Retrospectiva -->

# Como usamos a IA

<div class="cols" style="margin-top: 20px">
<div class="cartao">

### Ferramentas

<p style="font-size: 18.5px"><strong>Claude Code</strong>, com Claude Opus 5 e 5.5: implementação, testes, mensagens de commit, propostas de arquitetura, documentação e estes slides.</p>

</div>
<div class="cartao">

### Critérios seguidos

<p style="font-size: 18.5px"><strong>Sozinha:</strong> testes junto com cada capacidade e o porquê em cada commit.</p>
<p style="font-size: 18.5px"><strong>Só com pedido:</strong> cobrir <em>todas</em> as espécies num teste de invariante. Virou regra no <code>CLAUDE.md</code>.</p>

</div>
</div>

### Proporção do código do <code>iam-core</code>

<div class="pct">
<div><b>14%</b><span>nasceu no nosso código, sem IA</span></div>
<div><b>10%</b><span>nosso código, refatorado com IA</span></div>
<div><b>76%</b><span>extensões geradas com IA</span></div>
</div>
<p class="nota" style="margin-top: 8px">Linhas por arquivo, seguindo cada um até a origem. Contando só o tamanho que o núcleo tinha ao fim da refatoração: 9% · 3% · 88%.</p>

<div class="faixa">O registro de uso de IA está no repositório: <code>docs/uso-de-ia.md</code>.</div>

<!--
Ferramenta: Claude Code, com o modelo Claude Opus.
Proporção: o projeto começou sem IA, em 2025, com o modelo de usuários, grupos e permissões. Com a IA, esse código foi refatorado num núcleo genérico, e as extensões vieram depois. Contando por arquivo: 14% nasceu sem IA, 10% é código nosso refatorado com IA, 76% são extensões geradas com IA. A conta está em docs/uso-de-ia.md.
Critérios: sozinha, a IA escrevia os testes junto e explicava o porquê nos commits; ela precisou ser cobrada para testar todos os casos, e não só um exemplo.
-->

---

<div class="tempo">2 min</div>

# Erros da IA e divergências

<table class="erros" style="margin-top: 16px">
<tr><th>caso</th><th>o que aconteceu</th><th>detecção e correção</th></tr>
<tr><td>Erro 1</td><td>“Quem pode?” com <code>Diferente</code> devolvia o conjunto <strong>invertido</strong>: “ninguém”, quando o motor dizia “Bruno e Carla”.</td><td>O teste dizia varrer a matriz e varria só <code>Igual</code>. Agora ele é dirigido por <code>OperatorRegistry.nomes()</code>: 44 combinações.</td></tr>
<tr><td>Erro 2</td><td>Uma permissão dada sobre um arquivo específico (<code>ARQUIVO/a9</code>) também liberava <em>criar</em> arquivos: o pedido de criar não aponta arquivo nenhum, e o motor deixava passar.</td><td>Apareceu nos testes de alcance da regra. Agora, pedido sem alvo só vale para regra que não aponta um arquivo específico.</td></tr>
<tr><td>Erro 3</td><td><code>EDITAR_POST</code> irrestrito do admin valia sobre uma turma: o tipo do recurso não era conferido.</td><td>Apareceu ao calcular permissões efetivas pelo catálogo. O tipo passou a ter de bater.</td></tr>
<tr><td>Divergência da arquitetura</td><td>O “núcleo genérico” importava o classroom, e ação e tipo eram enums fechados.</td><td>O vocabulário virou interface e o núcleo virou módulo Maven: agora é o compilador que garante.</td></tr>
</table>

<div class="faixa">Lição: a IA escreve o teste que ilustra a regra; passamos a exigir o teste que a sustenta.</div>

<!--
Quem apresenta: Davi Aloízio.
Erro 1 é o principal. A pergunta "quem pode ler este arquivo?", com uma regra do tipo "Diferente", devolvia o contrário: "ninguém", quando a resposta certa era "Bruno e Carla". O teste dizia cobrir todos os operadores, mas testava só o Igual. Correção: o teste passou a pegar a lista de operadores do próprio código (44 combinações), e isso virou regra no CLAUDE.md.
Erros 2 e 3: duas regras que valiam onde não deviam. Os dois foram achados por testes.
Divergência: no começo, o "núcleo genérico" dependia do classroom. Viramos módulo Maven separado: agora é o compilador que impede.
-->

---

<!-- header: Encerramento -->

<div class="tempo">1 min</div>

# Aprendizados e próximos passos

<ul class="fecho" style="margin-top: 26px">
<li><b>Maior aprendizado sobre IA:</b> pedir o teste que sustenta a regra, com a lista de casos vinda da fonte da verdade. Uma amostra só ilustra.</li>
<li><b>Maior dificuldade:</b> manter as consultas ao contrário seguras a cada capacidade nova. A saída foi uma regra só: a poda nunca decide.</li>
<li><b>Com mais tempo:</b> políticas num banco, editáveis sem reiniciar; o núcleo publicado como artefato Maven; política de sessão que só restrinja.</li>
</ul>

<p class="tese" style="font-size: 44px; margin-top: 36px">Obrigado! Perguntas?</p>

<!--
Quem fecha: José Davi. Leia os três itens e abra para perguntas.
Perguntas prováveis, com resposta: veja ROTEIRO.md, seção "Perguntas que provavelmente virão" ("isso não é só um CRUD de permissões?", "por que não uma tabela?", "e o desempenho?").
-->
