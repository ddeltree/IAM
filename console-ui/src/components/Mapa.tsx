import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { resumir } from '@/lib/condicao'
import { cn } from '@/lib/utils'
import { ligados, montarGrafo, type NoDoMapa } from '@/lib/grafo'
import { useCenario } from '@/providers/CenarioProvider'
import type { Recurso } from '@/lib/types'
import Titulo from './Titulo'
import LinhaDeRegra, { Efeito } from './LinhaDeRegra'

const COLUNAS = ['Pessoas', 'Grupos e papéis', 'Políticas: as regras']

/**
 * O cenário inteiro num desenho: quem é membro de quê e de onde vêm as regras.
 * É a porta de entrada do console: antes de perguntar "pode?", a plateia vê de
 * onde a resposta vai sair.
 */
export default function Mapa() {
  const { cenario } = useCenario()
  const [escolhido, setEscolhido] = useState<string | null>(null)
  const grafo = useMemo(
    () => (cenario ? montarGrafo(cenario) : { nos: [], arestas: [] }),
    [cenario],
  )
  const acesos = escolhido ? ligados(escolhido, grafo.arestas) : null
  const no = grafo.nos.find((n) => n.id === escolhido)

  return (
    <>
      <Titulo
        titulo="Mapa"
        explicacao="Uma pessoa recebe as regras das políticas anexadas a ela e aos grupos de que faz parte. Clique em alguém, ou numa política, para ver o caminho."
      />

      <Diagrama
        nos={grafo.nos}
        arestas={grafo.arestas}
        acesos={acesos}
        escolhido={escolhido}
        onEscolher={(id) => setEscolhido(id === escolhido ? null : id)}
      />

      <div className="mt-4 min-h-24">
        {no ? (
          <Detalhe no={no} acesos={acesos!} nos={grafo.nos} />
        ) : (
          <p className="text-muted-foreground text-sm">
            Clique numa caixa para acender o caminho.
          </p>
        )}
      </div>

      <section className="mt-10">
        <h2 className="mb-1 text-lg font-semibold">Recursos</h2>
        <p className="text-muted-foreground mb-4 text-sm">
          Um objeto fica dentro de um bucket, e uma regra sobre o bucket alcança
          o que está dentro dele. Um recurso pode ter política própria.
        </p>
        <div className="flex flex-wrap items-start gap-4">
          {(cenario?.recursos ?? [])
            .filter((r) => !r.pai)
            .map((r) => (
              <CaixaDeRecurso
                key={r.ref}
                recurso={r}
                todos={cenario!.recursos}
              />
            ))}
        </div>
      </section>
    </>
  )
}

function Diagrama({
  nos,
  arestas,
  acesos,
  escolhido,
  onEscolher,
}: {
  nos: NoDoMapa[]
  arestas: [string, string][]
  acesos: Set<string> | null
  escolhido: string | null
  onEscolher: (id: string) => void
}) {
  const raiz = useRef<HTMLDivElement>(null)
  const [linhas, setLinhas] = useState<
    { de: string; para: string; d: string }[]
  >([])

  // as linhas dependem de onde o navegador pôs cada caixa: mede depois do
  // layout, e de novo sempre que o tamanho muda
  useLayoutEffect(() => {
    const el = raiz.current
    if (!el) return
    const medir = () => {
      const base = el.getBoundingClientRect()
      const caixa = (id: string) =>
        el
          .querySelector(`[data-no="${CSS.escape(id)}"]`)
          ?.getBoundingClientRect()
      setLinhas(
        arestas.flatMap(([de, para]) => {
          const a = caixa(de)
          const b = caixa(para)
          if (!a || !b) return []
          const x1 = a.right - base.left
          const y1 = a.top + a.height / 2 - base.top
          const x2 = b.left - base.left
          const y2 = b.top + b.height / 2 - base.top
          const meio = (x1 + x2) / 2
          return [
            {
              de,
              para,
              d: `M${x1},${y1} C${meio},${y1} ${meio},${y2} ${x2},${y2}`,
            },
          ]
        }),
      )
    }
    medir()
    const observador = new ResizeObserver(medir)
    observador.observe(el)
    return () => observador.disconnect()
  }, [arestas, nos])

  return (
    <div className="overflow-x-auto">
      <div
        ref={raiz}
        className="relative grid min-w-[52rem] grid-cols-[13rem_13rem_1fr] gap-x-20"
      >
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden
        >
          {linhas.map((l) => {
            const aceso = acesos?.has(l.de) && acesos.has(l.para)
            return (
              <path
                key={l.de + '>' + l.para}
                d={l.d}
                fill="none"
                strokeWidth={aceso ? 2.5 : 1.5}
                className={
                  aceso
                    ? 'stroke-neutral-900'
                    : acesos
                      ? 'stroke-neutral-200'
                      : 'stroke-neutral-400'
                }
              />
            )
          })}
        </svg>

        {COLUNAS.map((rotulo, coluna) => (
          <div key={rotulo} className="flex flex-col gap-3">
            <p className="text-muted-foreground text-sm">{rotulo}</p>
            <div className="flex flex-1 flex-col justify-center gap-3">
              {nos
                .filter((n) => n.coluna === coluna)
                .map((n) => (
                  <Caixa
                    key={n.id}
                    no={n}
                    aceso={!acesos || acesos.has(n.id)}
                    escolhido={n.id === escolhido}
                    onClick={() => onEscolher(n.id)}
                  />
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Caixa({
  no,
  aceso,
  escolhido,
  onClick,
}: {
  no: NoDoMapa
  aceso: boolean
  escolhido: boolean
  onClick: () => void
}) {
  const papel = no.principal?.tipo === 'PAPEL'
  return (
    <button
      data-no={no.id}
      aria-pressed={escolhido}
      onClick={onClick}
      className={cn(
        'bg-card relative rounded-lg border px-3 py-2 text-left transition-opacity',
        papel && 'border-dashed',
        escolhido && 'border-neutral-900 ring-2 ring-neutral-900',
        !aceso && 'opacity-35',
      )}
    >
      <span className="block font-medium">{no.titulo}</span>
      {papel && (
        <span className="text-muted-foreground mt-0.5 block text-xs">
          papel: vale para quem o assume
        </span>
      )}
      {no.regras && (
        <span className="mt-1 grid gap-1">
          {no.regras.map((s, i) => (
            <span
              key={i}
              className="flex flex-wrap items-center gap-1.5 text-xs"
            >
              <Efeito effect={s.effect} />
              <code>{s.action}</code>
              <span className="text-muted-foreground">sobre</span>
              <code>{s.resource}</code>
              {s.condition && (
                <span className="text-muted-foreground">
                  se <code>{resumir(s.condition)}</code>
                </span>
              )}
            </span>
          ))}
        </span>
      )}
    </button>
  )
}

/** O que a caixa escolhida quer dizer, em uma frase e uma lista. */
function Detalhe({
  no,
  acesos,
  nos,
}: {
  no: NoDoMapa
  acesos: Set<string>
  nos: NoDoMapa[]
}) {
  const p = no.principal
  if (p) {
    return (
      <div>
        <p className="mb-2 text-sm font-medium">
          Regras que valem para {p.nome} ({p.efetiva.length})
        </p>
        <div className="space-y-1">
          {p.efetiva.map((s, i) => (
            <LinhaDeRegra
              key={i}
              regra={s}
              origem={
                s.origem === 'inline' ? 'regra própria' : `de ${s.origem}`
              }
            />
          ))}
        </div>
        {p.tipo === 'PAPEL' &&
          p.confianca?.map((s, i) => (
            <p key={i} className="text-muted-foreground mt-2 text-sm">
              Pode assumir este papel quem atende:{' '}
              <code>{resumir(s.condition)}</code>
            </p>
          ))}
      </div>
    )
  }
  const recebem = nos.filter((n) => n.principal && acesos.has(n.id))
  return (
    <p className="text-sm">
      Recebem as regras de <strong>{no.titulo}</strong>:{' '}
      {recebem.length > 0
        ? recebem.map((n) => n.titulo).join(', ')
        : 'ninguém: ela não está anexada'}
      .
    </p>
  )
}

function CaixaDeRecurso({
  recurso,
  todos,
}: {
  recurso: Recurso
  todos: Recurso[]
}) {
  const filhos = todos.filter((r) => r.pai === recurso.ref)
  const dono = recurso.atributos['dono']?.join(', ')
  return (
    <div className="bg-card min-w-48 rounded-lg border p-3">
      <code className="text-sm font-medium">{recurso.ref}</code>
      {dono && (
        <p className="text-muted-foreground text-xs">
          dono: <span className="text-foreground">{dono}</span>
        </p>
      )}
      {recurso.politica && (
        <div className="mt-2 space-y-1">
          <p className="text-muted-foreground text-xs">política própria</p>
          {recurso.politica.statements.map((s, i) => (
            <LinhaDeRegra key={i} regra={s} />
          ))}
        </div>
      )}
      {filhos.length > 0 && (
        <div className="mt-2 space-y-2 border-l-2 pl-3">
          {filhos.map((f) => (
            <CaixaDeRecurso key={f.ref} recurso={f} todos={todos} />
          ))}
        </div>
      )}
    </div>
  )
}
