import type { Cenario, Principal, Statement } from './types'

/** Uma caixa do mapa. Coluna 0: pessoas; 1: grupos e papéis; 2: políticas. */
export type NoDoMapa = {
  id: string
  coluna: 0 | 1 | 2
  titulo: string
  principal?: Principal
  regras?: Statement[]
}

/** De quem herda para quem é herdado: pessoa → grupo → política. */
export type Aresta = [de: string, para: string]

export function montarGrafo(c: Cenario): {
  nos: NoDoMapa[]
  arestas: Aresta[]
} {
  const nos: NoDoMapa[] = []
  const arestas: Aresta[] = []

  // as regras próprias (inline) ficam dentro da caixa de quem as tem: como
  // caixa separada, a linha até elas cruzaria a coluna do meio
  const principal = (p: Principal, coluna: 0 | 1) => {
    nos.push({
      id: 'p:' + p.id,
      coluna,
      titulo: p.nome,
      principal: p,
      regras: p.inline.length > 0 ? p.inline : undefined,
    })
    for (const g of p.grupos ?? []) arestas.push(['p:' + p.id, 'p:' + g])
    for (const n of p.anexadas ?? []) arestas.push(['p:' + p.id, 'pol:' + n])
  }
  c.usuarios.forEach((p) => principal(p, 0))
  c.grupos.forEach((p) => principal(p, 1))
  c.papeis.forEach((p) => principal(p, 1))

  // a coluna das políticas segue a ordem de quem aponta para elas, grupos
  // primeiro: assim as linhas quase não se cruzam
  const terceira: NoDoMapa[] = c.politicas.map((pol) => ({
    id: 'pol:' + pol.nome,
    coluna: 2,
    titulo: pol.nome,
    regras: pol.statements,
  }))
  const ordem = [...c.grupos, ...c.papeis, ...c.usuarios].map(
    (p) => 'p:' + p.id,
  )
  const posicao = (id: string) => {
    const i = ordem.findIndex((de) =>
      arestas.some(([a, b]) => a === de && b === id),
    )
    return i < 0 ? ordem.length : i
  }
  terceira.sort((a, b) => posicao(a.id) - posicao(b.id))

  return { nos: [...nos, ...terceira], arestas }
}

/** Tudo o que se liga a `id`: de quem ele herda e quem herda dele. */
export function ligados(id: string, arestas: Aresta[]): Set<string> {
  const resultado = new Set([id])
  for (const [de, para] of [
    [0, 1],
    [1, 0],
  ] as const) {
    const vistos = new Set([id])
    const fila = [id]
    while (fila.length > 0) {
      const atual = fila.pop()!
      for (const a of arestas) {
        if (a[de] === atual && !vistos.has(a[para])) {
          vistos.add(a[para])
          resultado.add(a[para])
          fila.push(a[para])
        }
      }
    }
  }
  return resultado
}
