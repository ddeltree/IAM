// Tour guiado do console: cada passo mostra um cartão, executa a ação com um cursor
// visível e destaca o resultado. Avança com → / Espaço / PageDown (passador de slides).
//
//   node tour/tour.mjs            com janela; quem apresenta avança no teclado
//   node tour/tour.mjs --ato 4    começa num ato (para responder uma pergunta)
//   TOUR_AUTO=1 node tour/tour.mjs   sem janela, avança sozinho, salva um print por
//                                    passo e sai com código 1 se algum passo falhar
import { mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'
import { instalarOverlay } from './overlay.mjs'
import { passos } from './passos.mjs'

const BASE = process.env.TOUR_URL ?? 'http://localhost:5174'
const AUTO = process.env.TOUR_AUTO === '1'
const CAPTURAS = process.env.TOUR_CAPTURAS ?? join(tmpdir(), 'iam-tour')
const i = process.argv.indexOf('--ato')
const ATO_INICIAL = i > 0 ? Number(process.argv[i + 1]) : 0

async function abrirNavegador() {
  const opcoes = { headless: AUTO, args: AUTO ? [] : ['--start-maximized'] }
  try {
    return await chromium.launch(opcoes)
  } catch {
    // sem o navegador do Playwright baixado, usa o do sistema
    return chromium.launch({ ...opcoes, executablePath: '/usr/bin/chromium' })
  }
}

function ferramentas(page) {
  const t = {
    page,
    main: page.locator('main'),
    async clicar(loc) {
      // o cursor é só visual: se o React recriar o elemento no meio do caminho, o clique
      // de verdade (que o Playwright repete até o elemento estar estável) segue igual
      try {
        await loc.scrollIntoViewIfNeeded({ timeout: 2000 })
        const caixa = await loc.boundingBox({ timeout: 2000 })
        if (caixa) {
          await page.evaluate(([x, y]) => window.__tour.cursorPara(x, y), [
            caixa.x + Math.min(caixa.width / 2, 40),
            caixa.y + caixa.height / 2,
          ])
          await page.evaluate(() => window.__tour.pulso())
        }
      } catch {
        // segue para o clique
      }
      await loc.click()
    },
    aba: (nome) => t.clicar(page.getByRole('link', { name: nome, exact: true })),
    // Radix Select: abre, clica a opção exata e espera a lista fechar
    async escolher(combobox, opcao) {
      await t.clicar(combobox)
      await t.clicar(page.getByRole('option', { name: opcao, exact: true }))
      await page.getByRole('listbox').waitFor({ state: 'hidden' })
    },
    identidade: (nome) => t.escolher(page.getByRole('banner').getByRole('combobox'), nome),
    secao: (titulo) =>
      page.locator('section').filter({ has: page.getByRole('heading', { name: titulo }) }),
    blocoDoTitulo: (titulo) => page.getByRole('heading', { name: titulo, exact: true }).locator('..'),
    async reiniciarCenario() {
      await page.request.post(`${BASE}/api/cenario/reiniciar`)
      await page.goto(`${BASE}/simulador`)
      await t.identidade('Ana')
    },
  }
  return t
}

function htmlDoCartao(p, n, erro) {
  const dica = AUTO ? '' : '<div class="dica">→ avançar · ← refazer o ato · R recomeçar · H esconder</div>'
  const falha = erro
    ? `<p><b>Este passo não rodou.</b> Aperte → para seguir; o resto do tour continua.</p>`
    : ''
  return `<div class="ato">Ato ${p.ato} · ${n + 1}/${passos.length}</div>
    <h2>${p.titulo}</h2>${falha || p.texto}${dica}`
}

async function main() {
  const navegador = await abrirNavegador()
  const contexto = await navegador.newContext({
    viewport: AUTO ? { width: 1440, height: 900 } : null,
  })
  const page = await contexto.newPage()
  page.setDefaultTimeout(8000)
  // quem apresenta fechou a janela: acabou
  if (!AUTO) page.on('close', () => process.exit(0))
  await page.addInitScript(instalarOverlay)

  let acordar = null
  await page.exposeFunction('__tourTecla', (tecla) => {
    const f = acordar
    acordar = null
    f?.(tecla)
  })
  const esperarTecla = () =>
    AUTO ? new Promise((r) => setTimeout(() => r('proximo'), 200)) : new Promise((r) => (acordar = r))

  const t = ferramentas(page)
  const inicioDoAto = (ato) => Math.max(0, passos.findIndex((p) => p.ato >= ato))
  if (AUTO) mkdirSync(CAPTURAS, { recursive: true })

  await page.goto(`${BASE}/simulador`)
  await t.reiniciarCenario()

  const falhas = []
  let executados = 0
  let n = inicioDoAto(ATO_INICIAL)
  while (n < passos.length) {
    const p = passos[n]
    executados++
    await page.evaluate(() => window.__tour.limpar())
    await page.evaluate((html) => window.__tour.cartao(html), htmlDoCartao(p, n))
    let erro = null
    try {
      await p.acao?.(t)
      if (p.destaque) {
        const alvo = p.destaque(t)
        await alvo.first().waitFor()
        await alvo.evaluateAll((els) => {
          els[0].scrollIntoView({ block: 'center', behavior: 'smooth' })
          window.__tour.destacar(els)
        })
      }
    } catch (e) {
      erro = e
      await page.evaluate((html) => window.__tour.cartao(html, true), htmlDoCartao(p, n, erro))
    }

    if (AUTO) {
      await page.waitForTimeout(400) // o holofote termina de deslizar
      const arquivo = join(CAPTURAS, `${String(n + 1).padStart(2, '0')}-ato${p.ato}.png`)
      await page.screenshot({ path: arquivo })
      if (erro) falhas.push(`passo ${n + 1} (${p.titulo}): ${erro.message.split('\n')[0]}`)
    }

    const tecla = await esperarTecla()
    if (tecla === 'proximo') n++
    else if (tecla === 'voltar') n = inicioDoAto(p.ato)
    else if (tecla === 'recomecar') {
      await t.reiniciarCenario()
      n = inicioDoAto(ATO_INICIAL)
    }
  }

  if (AUTO) {
    console.log(`${executados - falhas.length}/${executados} passos ok · prints em ${CAPTURAS}`)
    falhas.forEach((f) => console.log(`FALHOU ${f}`))
    await navegador.close()
    process.exit(falhas.length ? 1 : 0)
  }
  await navegador.close()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
