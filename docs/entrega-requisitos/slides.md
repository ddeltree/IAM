---
marp: true
theme: default
paginate: true
size: 16:9
style: |
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800&display=swap');
  section {
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    background: #ffffff;
    color: #1e293b;
    padding: 50px 56px;
  }
  h1 {
    color: #0f172a;
    font-size: 2.4em;
    font-weight: 800;
    margin: 0 0 18px 0;
    line-height: 1.15;
  }
  h2 {
    color: #334155;
    font-size: 1.35em;
    font-weight: 600;
    margin: 0 0 28px 0;
  }
  h3 {
    color: #0f172a;
    font-size: 1.05em;
    font-weight: 700;
    margin: 0 0 10px 0;
  }
  p, li {
    font-size: 0.92em;
    line-height: 1.55;
    color: #334155;
  }
  ul {
    margin: 0;
    padding-left: 22px;
  }
  li {
    margin-bottom: 0.35em;
  }
  strong {
    color: #0f172a;
    font-weight: 700;
  }
  em {
    color: #0369a1;
    font-style: normal;
    font-weight: 600;
  }
  section.lead {
    background: linear-gradient(145deg, #0f172a 0%, #1e3a8a 100%);
    color: #f8fafc;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  section.lead h1 {
    color: #f8fafc;
    font-size: 3.2em;
    margin-bottom: 16px;
  }
  section.lead h2 {
    color: #bae6fd;
    font-weight: 400;
    font-size: 1.4em;
  }
  section.lead p {
    color: #cbd5e1;
  }
  .subtitle {
    font-size: 1.05em;
    color: #64748b;
    margin-top: -12px;
    margin-bottom: 32px;
  }
  .tag {
    display: inline-block;
    background: #e0f2fe;
    color: #0369a1;
    padding: 5px 14px;
    border-radius: 999px;
    font-size: 0.78em;
    font-weight: 700;
    margin-right: 8px;
    margin-bottom: 8px;
  }
  .tag-dark {
    background: #0f172a;
    color: #f8fafc;
  }
  .card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 18px 22px;
    margin-bottom: 14px;
  }
  .card h3 {
    margin-top: 0;
  }
  .two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
  }
  .three-col {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 18px;
  }
  .metric {
    text-align: center;
    padding: 22px;
    background: #f0f9ff;
    border-radius: 14px;
    border: 1px solid #bae6fd;
  }
  .metric .num {
    font-size: 2.4em;
    font-weight: 800;
    color: #0369a1;
    line-height: 1;
    margin-bottom: 6px;
  }
  .metric .label {
    font-size: 0.8em;
    color: #475569;
    font-weight: 600;
  }
  .big-quote {
    font-size: 1.25em;
    font-weight: 600;
    color: #0f172a;
    text-align: center;
    margin: 40px 0;
    line-height: 1.5;
  }
  .arrow-list {
    list-style: none;
    padding-left: 0;
  }
  .arrow-list li {
    padding-left: 28px;
    position: relative;
  }
  .arrow-list li::before {
    content: "→";
    position: absolute;
    left: 0;
    color: #0369a1;
    font-weight: 700;
  }
  pre {
    background: #0f172a;
    color: #e2e8f0;
    border-radius: 10px;
    padding: 16px 20px;
    font-size: 0.75em;
    line-height: 1.45;
    overflow: hidden;
  }
  code {
    font-family: 'JetBrains Mono', 'Fira Code', monospace;
  }
  .small {
    font-size: 0.78em;
    color: #64748b;
  }
  table {
    font-size: 0.8em;
    width: 100%;
    border-collapse: collapse;
  }
  th {
    background: #f1f5f9;
    color: #0f172a;
    padding: 10px 12px;
    text-align: left;
    font-weight: 700;
  }
  td {
    padding: 9px 12px;
    border-bottom: 1px solid #e2e8f0;
    color: #334155;
  }
  tr:last-child td {
    border-bottom: none;
  }
  .footer-note {
    position: absolute;
    bottom: 24px;
    left: 56px;
    right: 56px;
    font-size: 0.7em;
    color: #94a3b8;
  }
---

<!-- 
  Renderize com:
  marp docs/entrega-requisitos/slides.md --pdf -o docs/entrega-requisitos/slides.pdf --allow-local-files
-->

<!-- _class: lead -->

# IAM Core

## Autorização declarativa com RBAC/ABAC

Processo de Engenharia de Requisitos

<p style="margin-top: 64px;">
<span class="tag tag-dark">Elicitação</span>
<span class="tag tag-dark">Análise</span>
<span class="tag tag-dark">Documentação</span>
<span class="tag tag-dark">Validação</span>
</p>

---

# Contexto

## Por que um motor de autorização?

<div class="two-col">
<div>

### O problema

- Regras de acesso espalhadas por controllers, services e frontend
- Lógica repetida e inconsistente
- Difícil auditar: "quem pode isto?" vira caça manual
- Cada mudança de regra exige deploy de código

</div>
<div>

### A proposta do IAM Core

- Regras expressas como **dados declarativos**
- Motor genérico, desacoplado do domínio
- Mesma política responde a múltiplas perguntas
- Frontend consulta permissões, não as duplica

</div>
</div>

---

# 1. Elicitação

## Fontes utilizadas

<div class="three-col" style="margin-top: 18px;">
<div class="card">
<h3>Código-fonte</h3>
<p style="font-size: 0.85em;">Classes de domínio, motor de decisão, SPIs e consultas reversas.</p>
</div>
<div class="card">
<h3>README</h3>
<p style="font-size: 0.85em;">Propósito, contratos de integração e limites deliberados do módulo.</p>
</div>
<div class="card">
<h3>Testes</h3>
<p style="font-size: 0.85em;">Cenários executáveis que revelam comportamentos esperados.</p>
</div>
</div>

<div class="card" style="margin-top: 18px;">
<h3>Princípio orientador</h3>
<p>O sistema deve decidir se um principal pode uma ação sobre um recurso — e, tão importante quanto, <em>se deixar perguntar</em> quem pode, sobre o que e por que não.</p>
</div>

---

# 1. Elicitação

## As cinco perguntas do IAM Core

<div class="three-col" style="margin-top: 16px;">
<div class="metric">
<div class="num">1</div>
<div class="label">Posso?</div>
<p style="font-size: 0.72em; margin-top: 8px;">isAllowed(principal, ação, recurso)</p>
</div>
<div class="metric">
<div class="num">2</div>
<div class="label">Por que não?</div>
<p style="font-size: 0.72em; margin-top: 8px;">avaliar() + explicar()</p>
</div>
<div class="metric">
<div class="num">3</div>
<div class="label">O que posso?</div>
<p style="font-size: 0.72em; margin-top: 8px;">efetivas().sobre()</p>
</div>
</div>

<div class="two-col" style="margin-top: 18px;">
<div class="metric">
<div class="num">4</div>
<div class="label">Quem pode isto?</div>
<p style="font-size: 0.72em; margin-top: 8px;">consultas().quemPode()</p>
</div>
<div class="metric">
<div class="num">5</div>
<div class="label">Sobre o que posso agir?</div>
<p style="font-size: 0.72em; margin-top: 8px;">consultas().ondePosso()</p>
</div>
</div>

---

# 1. Elicitação

## Requisitos elicitados

<div class="two-col">
<div>

### Decisão e política

- Avaliar acesso com negação por padrão
- Cláusulas com efeito, ação, recurso e condição
- Concessão e negação explícita
- Curingas em ações e recursos

</div>
<div>

### Identidade e compartilhamento

- Usuários, grupos, papéis e sessões
- Herança de políticas via grafo
- Políticas nomeadas reutilizáveis
- Políticas anexadas ao próprio recurso

</div>
</div>

<div class="two-col" style="margin-top: 14px;">
<div>

### Atributos e contexto

- Condições sobre atributos do principal
- Atributos do recurso e de seus pais
- Variáveis como `${principal:id}`
- Dados da requisição e do instante

</div>
<div>

### Consultas e extensão

- Quem pode, sobre o que e o que posso
- Filtros em memória e em SQL
- Explicação de decisões
- SPIs e operadores customizados

</div>
</div>

---

# 2. Análise

## Arquitetura conceitual

<pre><code>┌────────────────────────────────────────────────────────┐
│  Aplicação                                             │
│  ├── Vocabulário: Action, ResourceType                 │
│  ├── Entidades: User, Group, Role, Resource            │
│  └── Adaptadores: AttributeProvider, PrincipalDirectory│
│                       ActionCatalog, SqlMapping        │
│                         │                              │
│                         ▼                              │
│  ┌────────────────────────────────────────────────┐    │
│  │  IAM Core                                      │    │
│  │  • AuthorizationEngine  (decisão)              │    │
│  │  • Statement            (cláusula)             │    │
│  │  • Policy / PolicyQuery (política e consultas) │    │
│  │  • ContextResolver      (atributos)            │    │
│  │  • EffectivePermissions (ações disponíveis)    │    │
│  └────────────────────────────────────────────────┘    │
└────────────────────────────────────────────────────────┘</code></pre>

---

# 2. Análise

## Entidades do domínio

<div class="three-col">
<div class="card">
<h3>Principal</h3>
<p>Quem pede autorização. Pode ser <strong>User</strong>, <strong>Group</strong>, <strong>Role</strong> ou <strong>Session</strong>.</p>
</div>
<div class="card">
<h3>Resource</h3>
<p>O alvo da ação. Qualquer objeto com <code>getType()</code> e <code>getId()</code>, opcionalmente com pai.</p>
</div>
<div class="card">
<h3>Permission</h3>
<p>O par <strong>ação + tipo de recurso</strong> que identifica o que está sendo pedido.</p>
</div>
</div>

<div class="two-col" style="margin-top: 14px;">
<div class="card">
<h3>Statement</h3>
<p>Uma cláusula: <strong>Effect</strong> + <strong>Action</strong> + <strong>Resource</strong> + <strong>Condition</strong> + <strong>Sid</strong>.</p>
</div>
<div class="card">
<h3>Policy</h3>
<p>Conjunto <em>nomeado</em> e <em>imutável</em> de statements, anexável a vários principais.</p>
</div>
</div>

---

# 2. Análise

## Herança e composição

<div class="card">
<ul class="arrow-list">
<li><strong>User</strong> pertence a <strong>Group</strong> → herda políticas via <code>herdaDe()</code></li>
<li><strong>Session</strong> assume <strong>Role</strong> → herda permissões do papel temporariamente</li>
<li><strong>Group</strong> e <strong>User</strong> anexam <strong>Policy</strong> → reutilizam cláusulas sem copiá-las</li>
<li><strong>Resource</strong> possui <strong>Policy</strong> própria → dono compartilha sem alterar identidade</li>
</ul>
</div>

<div class="big-quote" style="margin: 28px 0 0 0;">
O motor não sabe o que é grupo, papel ou sessão.<br>
Apenas percorre o grafo de principais somando cláusulas.
</div>

---

# 2. Análise

## Regra de decisão

<div class="big-quote">
Negação explícita vence qualquer concessão.<br>
Na ausência das duas, o padrão é negar.
</div>

<div class="two-col" style="margin-top: 20px;">
<div class="card">
<h3>Ordem de avaliação</h3>
<ol style="font-size: 0.85em; padding-left: 18px;">
<li>Política inline do principal</li>
<li>Políticas dos principais herdados</li>
<li>Política anexada ao recurso</li>
</ol>
</div>
<div class="card">
<h3>Segurança das consultas</h3>
<p style="font-size: 0.85em;">A extração de restrição só <strong>escolhe candidatos</strong>. O motor <strong>avalia cada sobrevivente</strong>. Erro no extrator custa desempenho, nunca acesso indevido.</p>
</div>
</div>

---

# 3. Documentação

## Das cláusulas às Histórias de Usuário

<div class="two-col">
<div>

### Estrutura

- Código e título
- Narrativa em formato de HU
- Critérios de aceitação testáveis
- Prioridade e dependências
- Rastreabilidade ao código

</div>
<div>

### Critério de prioridade

- <strong>P0</strong>: fundo técnico
- <strong>P1</strong>: MVP de autorização
- <strong>P2</strong>: diferencial do produto
- <strong>P3</strong>: evolução e operação

</div>
</div>

---

# 3. Documentação

## HUs prioritárias — P0

<div class="card">
<h3>Fundamentais para qualquer decisão</h3>
<ul>
<li><strong>HU-01</strong> — Avaliar acesso básico</li>
<li><strong>HU-02</strong> — Modelar principais e recursos como interfaces abertas</li>
<li><strong>HU-03</strong> — Expressar permissões como cláusulas declarativas</li>
<li><strong>HU-04</strong> — Avaliar condições baseadas em atributos (ABAC)</li>
</ul>
</div>

<p class="small" style="margin-top: 14px;">Sem essas, não existe motor nem política. Implementadas primeiro.</p>

---

# 3. Documentação

## HUs prioritárias — P1

<div class="two-col">
<div class="card">
<h3>Identidade e compartilhamento</h3>
<ul style="font-size: 0.88em;">
<li><strong>HU-05</strong> — Herança via grupos</li>
<li><strong>HU-06</strong> — Políticas nomeadas</li>
<li><strong>HU-07</strong> — Política no recurso</li>
<li><strong>HU-08</strong> — Papéis e sessões</li>
</ul>
</div>
<div class="card">
<h3>Observabilidade</h3>
<ul style="font-size: 0.88em;">
<li><strong>HU-09</strong> — Explicar decisões de acesso</li>
</ul>
<p style="font-size: 0.82em;">Permite responder "por que não?" com clareza, essencial para suporte e auditoria.</p>
</div>
</div>

---

# 3. Documentação

## HUs prioritárias — P2 e P3

<div class="two-col">
<div class="card">
<h3>P2 — Diferencial</h3>
<ul style="font-size: 0.86em;">
<li><strong>HU-10</strong> — Quem pode isto?</li>
<li><strong>HU-11</strong> — Sobre o que posso agir?</li>
<li><strong>HU-12</strong> — O que posso fazer aqui?</li>
<li><strong>HU-13</strong> — Curingas em ações e recursos</li>
<li><strong>HU-14</strong> — Serializar políticas como documentos</li>
</ul>
</div>
<div class="card">
<h3>P3 — Evolução</h3>
<ul style="font-size: 0.86em;">
<li><strong>HU-15</strong> — Notificar mudanças em políticas</li>
<li><strong>HU-16</strong> — Extender operadores de condição</li>
</ul>
<p style="font-size: 0.8em;">Melhoram operação e abertura, mas não bloqueiam o produto.</p>
</div>
</div>

---

# 3. Documentação

## Rastreabilidade

| HU | Evidência direta no código |
|----|---------------------------|
| HU-01 | `AuthorizationEngine.avaliar()` |
| HU-03 | `Statement.java` |
| HU-04 | `Condition.java`, `ContextResolver.java` |
| HU-05 | `User.java`, `Group.java`, `MembershipManager.java` |
| HU-07 | `ResourcePolicyProvider`, `PoliticaNoRecursoTest` |
| HU-08 | `Role.java`, `Session.java`, `SessionBroker.java` |
| HU-10 | `PolicyQuery.quemPode()` |
| HU-11 | `ResourceConstraint`, `PredicateRenderer`, `SqlWhereRenderer` |

---

# 4. Validação

## Critérios de aceitação testáveis

<div class="two-col">
<div>

### Transformação

Requisitos vagos foram convertidos em asserções mensuráveis.

</div>
<div>

### Exemplo

<p style="font-size: 0.86em;">"Usuário em grupo herda permissões" virou:</p>
<p style="font-size: 0.86em;"><em>"Dado U em G, quando G concede ação A, então <code>isAllowed(U, A, R)</code> é verdadeiro."</em></p>

</div>
</div>

<div class="card" style="margin-top: 18px;">
<h3>Regra de ouro</h3>
<p>Se não havia teste ou critério capaz de <strong>invalidar</strong> o requisito, ele não era considerado refinado.</p>
</div>

---

# 4. Validação

## Testes como especificação executável

<div class="two-col">
<div class="card">
<h3>ExemploDeAdaptacaoTest</h3>
<p style="font-size: 0.85em;">Prova que as cinco perguntas respondem com quatro SPIs simples.</p>
</div>
<div class="card">
<h3>ConsultabilidadeTest</h3>
<p style="font-size: 0.85em;">Garante que poda e varredura sempre concordam.</p>
</div>
</div>

<div class="two-col" style="margin-top: 14px;">
<div class="card">
<h3>PapelESessaoTest</h3>
<p style="font-size: 0.85em;">Valida que papel só vale sob sessão e separa acessos diretos de via papel.</p>
</div>
<div class="card">
<h3>PoliticaNoRecursoTest</h3>
<p style="font-size: 0.85em;">Confere compartilhamento e visibilidade nas consultas reversas.</p>
</div>
</div>

---

# 4. Validação

## Checklist INVEST

<div class="three-col" style="margin-top: 20px;">
<div class="metric">
<div class="num">I</div>
<div class="label">Independente</div>
<p style="font-size: 0.7em; margin-top: 6px;">Não dependem de interface gráfica</p>
</div>
<div class="metric">
<div class="num">N</div>
<div class="label">Negociável</div>
<p style="font-size: 0.7em; margin-top: 6px;">Escopo ajustável</p>
</div>
<div class="metric">
<div class="num">V</div>
<div class="label">Valiosa</div>
<p style="font-size: 0.7em; margin-top: 6px;">Para quem integra o IAM</p>
</div>
</div>

<div class="three-col" style="margin-top: 18px;">
<div class="metric">
<div class="num">E</div>
<div class="label">Estimável</div>
<p style="font-size: 0.7em; margin-top: 6px;">Critérios claros</p>
</div>
<div class="metric">
<div class="num">S</div>
<div class="label">Pequena</div>
<p style="font-size: 0.7em; margin-top: 6px;">Cabe em uma sprint</p>
</div>
<div class="metric">
<div class="num">T</div>
<div class="label">Testável</div>
<p style="font-size: 0.7em; margin-top: 6px;">Com assertivas</p>
</div>
</div>

---

# 4. Validação

## Limites deliberados

<div class="card">
<ul class="arrow-list">
<li><strong>Sem política de sessão restritiva</strong> — o motor soma políticas; uma sessão intersectante seria enganosa</li>
<li><strong>Sem misturar "pode" com "chegaria a poder"</strong> — consulta <code>quemPode</code> separa diretos de via papel</li>
<li><strong>Sem persistência embutida</strong> — <code>PolicyRepository</code> é costura; a aplicação escolhe o meio</li>
<li><strong>Sem expor sid no erro 403</strong> — evita vazamento de informação para o usuário final</li>
</ul>
</div>

---

<!-- _class: lead -->

# Resultado

## 16 histórias priorizadas

## Modelo conceitual validado

## Requisitos testáveis e rastreáveis ao código

<p style="margin-top: 60px; font-size: 1.1em;">
IAM Core · Autorização declarativa · RBAC/ABAC
</p>
