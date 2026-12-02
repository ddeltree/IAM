// Roda dentro da página (via addInitScript): o cartão de texto, o holofote e o cursor
// falso. Não toca no código do console; só desenha por cima dele.
export function instalarOverlay() {
  if (window.__tour) return

  const css = `
    #tour-holofote { position: fixed; z-index: 2147483000; pointer-events: none; border-radius: 10px;
      border: 3px solid #4f6fe0; box-shadow: 0 0 0 9999px rgba(12, 17, 30, .55);
      transition: all .35s ease; opacity: 0; }
    #tour-cartao { position: fixed; z-index: 2147483001; right: 28px; bottom: 28px; width: 430px;
      background: #1b2333; color: #fcfcfa; border-radius: 12px; padding: 18px 22px 14px;
      font: 16px/1.45 'IBM Plex Sans', 'Inter', system-ui, sans-serif;
      box-shadow: 0 18px 50px rgba(0, 0, 0, .35); transition: opacity .2s, top .3s, bottom .3s; }
    #tour-cartao.topo { bottom: auto; top: 28px; }
    #tour-cartao.oculto { opacity: 0; }
    #tour-cartao .ato { font: 600 12px/1 'IBM Plex Mono', monospace; letter-spacing: .08em;
      text-transform: uppercase; color: #f08a7e; margin-bottom: 8px; }
    #tour-cartao h2 { font: 700 21px/1.2 'IBM Plex Sans Condensed', 'Inter', sans-serif; margin: 0 0 8px; }
    #tour-cartao p { margin: 0 0 8px; color: #e4e8ef; }
    #tour-cartao code { font: 13.5px 'IBM Plex Mono', monospace; background: rgba(255, 255, 255, .12);
      padding: 1px 5px; border-radius: 4px; }
    #tour-cartao b { color: #fff; }
    #tour-cartao .dica { font: 12px 'IBM Plex Mono', monospace; color: #8b93a7; margin-top: 10px; }
    #tour-cartao.erro { background: #7a1d17; }
    #tour-cursor { position: fixed; z-index: 2147483002; width: 26px; height: 26px; left: -40px; top: -40px;
      pointer-events: none; transition: left .6s cubic-bezier(.4, 0, .2, 1), top .6s cubic-bezier(.4, 0, .2, 1); }
    #tour-cursor::after { content: ''; position: absolute; left: -9px; top: -9px; width: 18px; height: 18px;
      border-radius: 50%; background: rgba(79, 111, 224, .5); transform: scale(0); }
    #tour-cursor.pulso::after { animation: tour-pulso .45s ease-out; }
    @keyframes tour-pulso { from { transform: scale(.4); opacity: 1 } to { transform: scale(2.4); opacity: 0 } }
  `
  const seta =
    '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M3 2l7 19 2.6-7.4L20 11z" ' +
    'fill="#fff" stroke="#1b2333" stroke-width="1.6" stroke-linejoin="round"/></svg>'

  let holofote, cartao, cursor
  let alvos = []
  function montar() {
    if (document.getElementById('tour-cartao')) return
    const estilo = document.createElement('style')
    estilo.textContent = css
    holofote = Object.assign(document.createElement('div'), { id: 'tour-holofote' })
    cartao = Object.assign(document.createElement('div'), { id: 'tour-cartao' })
    cursor = Object.assign(document.createElement('div'), { id: 'tour-cursor', innerHTML: seta })
    document.documentElement.append(estilo, holofote, cartao, cursor)
  }

  // o holofote segue o alvo a cada quadro: re-render do React, scroll e resize não o perdem
  function seguir() {
    const vivos = alvos.filter((el) => el.isConnected)
    if (vivos.length && holofote) {
      // vários alvos: o holofote cobre o retângulo que contém todos
      const rs = vivos.map((el) => el.getBoundingClientRect())
      const r = {
        left: Math.min(...rs.map((x) => x.left)), top: Math.min(...rs.map((x) => x.top)),
        right: Math.max(...rs.map((x) => x.right)), bottom: Math.max(...rs.map((x) => x.bottom)),
      }
      r.width = r.right - r.left
      r.height = r.bottom - r.top
      Object.assign(holofote.style, {
        left: `${r.left - 8}px`, top: `${r.top - 8}px`,
        width: `${r.width + 16}px`, height: `${r.height + 16}px`, opacity: '1',
      })
      // o cartão sai de baixo do alvo quando os dois se cruzariam
      const c = cartao.getBoundingClientRect()
      const cruza = r.right > window.innerWidth - c.width - 40 && r.bottom > window.innerHeight - c.height - 40
      cartao.classList.toggle('topo', cruza)
    } else if (holofote) {
      holofote.style.opacity = '0'
      cartao?.classList.remove('topo')
    }
    requestAnimationFrame(seguir)
  }

  window.__tour = {
    cartao(html, erro) {
      montar()
      cartao.innerHTML = html
      cartao.classList.toggle('erro', Boolean(erro))
      cartao.classList.remove('oculto')
    },
    destacar(els) { montar(); alvos = els },
    limpar() { alvos = [] },
    alternarCartao() { cartao?.classList.toggle('oculto') },
    cursorPara(x, y) {
      montar()
      cursor.style.left = `${x}px`
      cursor.style.top = `${y}px`
      return new Promise((r) => setTimeout(r, 650))
    },
    pulso() {
      cursor.classList.remove('pulso')
      void cursor.offsetWidth
      cursor.classList.add('pulso')
    },
  }

  const teclas = {
    ArrowRight: 'proximo', ' ': 'proximo', PageDown: 'proximo', Enter: 'proximo',
    ArrowLeft: 'voltar', PageUp: 'voltar', r: 'recomecar', R: 'recomecar', h: 'ocultar', H: 'ocultar',
  }
  window.addEventListener('keydown', (e) => {
    const acao = teclas[e.key]
    if (!acao || !window.__tourTecla) return
    e.preventDefault()
    e.stopPropagation()
    if (acao === 'ocultar') window.__tour.alternarCartao()
    else window.__tourTecla(acao)
  }, true)

  document.addEventListener('DOMContentLoaded', montar)
  requestAnimationFrame(seguir)
}
