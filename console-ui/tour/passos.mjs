// O roteiro do tour. Cada passo: o cartão (título e texto, em HTML), a ação que o tour
// executa ao entrar no passo e o elemento que fica em destaque no fim.
// Atos 0–3: a demonstração (cerca de 3 min). Atos 4–5: bônus, para responder perguntas.
export const passos = [
  // ── Ato 0 · abertura ─────────────────────────────────────────────
  {
    ato: 0,
    titulo: 'Um console sem domínio próprio',
    texto: `<p>Este é o <b>console</b>, uma das aplicações que usam a biblioteca <b>IAM Core</b>.</p>
      <p>As ações e os tipos de recurso abaixo não estão no código: foram <b>digitados na tela</b>.
      O núcleo não sabe o que é um bucket; ele só compara nomes e avalia condições.</p>`,
    acao: (t) => t.aba('Vocabulário'),
    destaque: (t) => t.blocoDoTitulo('Permissões declaradas'),
  },
  {
    ato: 0,
    titulo: 'O cenário: um serviço de arquivos',
    texto: `<p>Três usuárias: <b>Ana</b>, <b>Bruno</b> e <b>Carla</b>. Dois grupos: Leitores e
      Escritores. Buckets com dono, e um papel de <b>Auditor</b>.</p>
      <p>Aqui em cima escolhemos <b>quem está perguntando</b>: cada resposta depende de quem pede.</p>`,
    destaque: (t) => t.page.getByRole('banner').getByRole('combobox'),
  },

  // ── Ato 1 · uma decisão, e por que ela foi tomada (HU-01, HU-09) ──
  {
    ato: 1,
    titulo: 'Bruno pode escrever no bucket da Ana?',
    texto: `<p>No <b>Simulador</b>, o Bruno pede <code>ESCREVER</code> sobre o bucket
      <code>relatorios</code>, que é da Ana.</p>
      <p>A resposta: <b>Negado</b>. Mas um "não" sozinho não ajuda ninguém a corrigir a política.</p>`,
    acao: async (t) => {
      await t.identidade('Bruno')
      await t.aba('Simulador')
      await t.escolher(t.main.getByRole('combobox').nth(0), 'ESCREVER · BUCKET')
      await t.escolher(t.main.getByRole('combobox').nth(1), 'BUCKET/relatorios')
      await t.main.getByText('Negado', { exact: true }).waitFor()
    },
    destaque: (t) => t.main.getByText('Negado', { exact: true }).locator('xpath=../..'),
  },
  {
    ato: 1,
    titulo: 'Existe uma regra, e ela não passou',
    texto: `<p>Uma cláusula fala sobre escrever: <code>oDonoPodeTudo</code>, que o Bruno herda do
      grupo <b>Escritores</b>. Ela alcança este bucket, mas a <b>condição não passou</b>.</p>
      <p>Sem nenhuma regra que conceda, vale a <b>negação padrão</b>.</p>`,
    destaque: (t) =>
      t.blocoDoTitulo('Cláusulas consideradas').getByText('condição não passou').locator('xpath=../..'),
  },
  {
    ato: 1,
    titulo: 'O que a condição comparou',
    texto: `<p>A condição é <code>recurso:dono = \${principal:id}</code>: "o dono do recurso é quem
      está pedindo".</p><p>O motor mostra os valores: <code>recurso:dono = ana</code> contra
      <code>principal:id = bruno</code>. Não bateu.</p>`,
    destaque: (t) =>
      t.blocoDoTitulo('Contexto resolvido')
        .getByRole('row')
        .filter({ hasText: /^(principal:id|recurso:dono)/ }),
  },
  {
    ato: 1,
    titulo: 'A mesma pergunta, feita pela Ana',
    texto: `<p>Mesma regra, outra pessoa: agora <b>Permitido</b>, e a mesma cláusula aparece
      marcada como a que <b>decidiu</b>.</p>
      <p>Uma regra só serve a todo mundo: o que muda é o contexto de quem pede.</p>`,
    acao: async (t) => {
      await t.identidade('Ana')
      await t.main.getByText('Permitido', { exact: true }).waitFor()
    },
    destaque: (t) =>
      t.blocoDoTitulo('Cláusulas consideradas').getByText('decidiu').locator('xpath=../..'),
  },

  // ── Ato 2 · a condição é dado (HU-04, HU-14) ─────────────────────
  {
    ato: 2,
    titulo: 'A regra não é um if: é um documento',
    texto: `<p>Em <b>Políticas</b>, abrimos a política <code>DonoMandaNoSeu</code>, de onde veio
      a cláusula que acabamos de ver.</p>
      <p>A condição está montada como uma <b>árvore</b>: chave <code>recurso:dono</code>,
      operador, valor <code>\${principal:id}</code>. Ninguém escreveu código para isso.</p>`,
    acao: async (t) => {
      await t.aba('Políticas')
      await t.clicar(
        t.main
          .getByText('DonoMandaNoSeu', { exact: true })
          .locator('xpath=ancestor::div[.//button[normalize-space()="editar"]][1]')
          .getByRole('button', { name: 'editar' }),
      )
    },
    destaque: (t) =>
      t.main.getByRole('combobox').filter({ hasText: 'recurso:dono' }).locator('xpath=..'),
  },
  {
    ato: 2,
    titulo: 'A mesma condição, como dado',
    texto: `<p>Este JSON é a mesma condição. Ele se guarda, se transmite, se lê de volta e,
      principalmente, <b>se inspeciona</b>.</p>
      <p>Como o motor consegue ler a regra, e não só executá-la, ele responde também as perguntas
      ao contrário, na próxima tela.</p>`,
    destaque: (t) => t.page.locator('pre').filter({ hasText: '"Igual"' }),
  },

  // ── Ato 3 · as perguntas ao contrário (HU-10, HU-11) ─────────────
  {
    ato: 3,
    titulo: 'Quem pode ler o bucket relatorios?',
    texto: `<p>Em <b>Consultas</b>, a pergunta vira do avesso: não "a Ana pode?", mas
      <b>"quem pode?"</b>.</p><p>Agora, só a <b>Ana</b>, a dona.</p>`,
    acao: async (t) => {
      await t.aba('Consultas')
      const secao = t.secao('Quem pode isto?')
      await t.escolher(secao.getByRole('combobox').nth(0), 'LER · BUCKET')
      await t.escolher(secao.getByRole('combobox').nth(1), 'BUCKET/relatorios')
      await secao.getByText('Podem agora', { exact: true }).waitFor()
    },
    destaque: (t) => t.secao('Quem pode isto?').getByText('Podem agora', { exact: true }).locator('xpath=..'),
  },
  {
    ato: 3,
    titulo: 'Quem pode agora, e quem poderia',
    texto: `<p>Assumindo o papel <b>Auditor</b>, os três chegariam a ler.</p>
      <p>As duas respostas vêm <b>separadas de propósito</b>: uma auditoria que junta "quem pode"
      com "quem consegue chegar a poder" superestima o acesso.</p>`,
    destaque: (t) =>
      t.secao('Quem pode isto?').getByText('Chegariam assumindo um papel').locator('xpath=..'),
  },
  {
    ato: 3,
    titulo: 'Sobre o que a Ana pode escrever?',
    texto: `<p>A outra pergunta: <b>"sobre o que posso agir?"</b>. A resposta não é uma lista, é um
      <b>filtro</b>, tirado da própria política.</p>
      <p>O mesmo filtro vira predicado em memória ou um <code>WHERE</code> no banco da aplicação.</p>`,
    acao: async (t) => {
      const secao = t.secao('Sobre o que posso agir?')
      await t.escolher(secao.getByRole('combobox').nth(0), 'ESCREVER · BUCKET')
      await secao.getByText('A mesma restrição, em SQL').waitFor()
    },
    destaque: (t) => t.secao('Sobre o que posso agir?').locator('pre'),
  },
  {
    ato: 3,
    titulo: 'O núcleo não sabe o que é um bucket',
    texto: `<p>Nada do que vimos está no núcleo. Ele não conhece bucket, dono nem auditor: compara
      nomes e avalia condições.</p>
      <p>Por isso o mesmo <b>IAM Core</b> roda também dentro da sala de aula, o classroom, sem que
      uma aplicação saiba da outra.</p>`,
    destaque: (t) => t.secao('Sobre o que posso agir?').getByText(/Os recursos que ela alcança/).locator('xpath=..'),
  },

  // ── Ato 4 · bônus: política no recurso (HU-07) ───────────────────
  {
    ato: 4,
    titulo: 'Compartilhar sem mexer na política de ninguém',
    texto: `<p>Em <b>Recursos</b>, o bucket <code>folha</code> é do Bruno e tem uma política
      <b>própria</b>: concede leitura à Carla.</p>
      <p>Quem concede é o dono do objeto, sobre o objeto. Como no S3 da AWS.</p>`,
    acao: (t) => t.aba('Recursos'),
    destaque: (t) => t.main.getByText(/política do próprio recurso/).locator('xpath=..'),
  },
  {
    ato: 4,
    titulo: 'A Carla lê a folha',
    texto: `<p>No Simulador: <b>Permitido</b>, e a origem da concessão é o próprio recurso,
      <code>BUCKET/folha</code>.</p>`,
    acao: async (t) => {
      await t.identidade('Carla')
      await t.aba('Simulador')
      await t.escolher(t.main.getByRole('combobox').nth(0), 'LER · BUCKET')
      await t.escolher(t.main.getByRole('combobox').nth(1), 'BUCKET/folha')
      await t.main.getByText('Permitido', { exact: true }).waitFor()
    },
    destaque: (t) => t.main.getByText('Permitido', { exact: true }).locator('xpath=../..'),
  },
  {
    ato: 4,
    titulo: 'A política da Carla não mudou',
    texto: `<p>Em <b>Principais</b>, a política efetiva da Carla não diz nada sobre a folha.
      Ela nem sabe que recebeu acesso: a regra mora no recurso.</p>`,
    acao: async (t) => {
      await t.aba('Principais')
      await t.clicar(cartaoDaCarla(t).locator('summary'))
    },
    destaque: (t) => cartaoDaCarla(t).locator('details'),
  },

  // ── Ato 5 · bônus: assumir um papel (HU-08) ──────────────────────
  {
    ato: 5,
    titulo: 'A Carla não lê o relatorios',
    texto: `<p>O bucket <code>relatorios</code> é da Ana e não é público: para a Carla,
      <b>Negado</b>.</p>`,
    acao: async (t) => {
      await t.identidade('Carla')
      await t.aba('Simulador')
      await t.escolher(t.main.getByRole('combobox').nth(0), 'LER · BUCKET')
      await t.escolher(t.main.getByRole('combobox').nth(1), 'BUCKET/relatorios')
      await t.main.getByText('Negado', { exact: true }).waitFor()
    },
    destaque: (t) => t.main.getByText('Negado', { exact: true }).locator('xpath=../..'),
  },
  {
    ato: 5,
    titulo: 'Ela assume o papel de Auditor',
    texto: `<p>Em <b>Principais → Papéis</b>, a Carla assume o papel <b>Auditor</b>. Quem pode
      assumi-lo diz a política de confiança do papel: membros do grupo Leitores.</p>
      <p>A faixa no topo mostra que agora quem age é uma <b>sessão</b>.</p>`,
    acao: async (t) => {
      await t.aba('Principais')
      await t.clicar(t.main.getByRole('button', { name: 'Papéis', exact: true }))
      await t.clicar(t.main.getByRole('button', { name: 'assumir como Carla' }))
      await t.page.getByText('Você está exercendo o papel').waitFor()
    },
    destaque: (t) => t.page.getByText('Você está exercendo o papel').locator('xpath=..'),
  },
  {
    ato: 5,
    titulo: 'A mesma pergunta, agora como sessão',
    texto: `<p><b>Permitido</b>: a concessão veio do papel.</p>
      <p>Ela não virou outra pessoa. <code>principal:id</code> agora é o id da <b>sessão</b>, e
      <code>sessao:origem</code> guarda quem está por trás. Por isso uma regra "o autor pode
      editar" deixa de valer sob um papel.</p>`,
    acao: async (t) => {
      await t.aba('Simulador')
      await t.escolher(t.main.getByRole('combobox').nth(0), 'LER · BUCKET')
      await t.escolher(t.main.getByRole('combobox').nth(1), 'BUCKET/relatorios')
      await t.main.getByText('Permitido', { exact: true }).waitFor()
    },
    destaque: (t) =>
      t.blocoDoTitulo('Contexto resolvido')
        .getByRole('row')
        .filter({ hasText: /^(principal:id|sessao:origem)/ }),
  },
  {
    ato: 5,
    titulo: 'Largar a sessão',
    texto: `<p>Ao largar a sessão, quem pergunta volta a ser a Carla, com o acesso de antes.
      O papel valeu só enquanto foi exercido.</p>`,
    acao: (t) => t.clicar(t.page.getByRole('button', { name: 'Largar sessão' })),
    destaque: (t) => t.page.getByRole('banner').getByRole('combobox'),
  },
]

// o cartão da Carla em Principais: o nome também aparece no topo, então busca dentro do main
function cartaoDaCarla(t) {
  return t.main.getByText('Carla', { exact: true }).locator('xpath=ancestor::div[.//summary][1]')
}
