import { useState, type ReactNode } from 'react'
import { Plus, Trash2, UserPlus, X } from 'lucide-react'
import {
  anexarPolitica,
  apagarPrincipal,
  assumirPapel,
  criarPrincipal,
  desanexarPolitica,
  entrarNoGrupo,
  removerClausula,
  sairDoGrupo,
} from '@/lib/api'
import { useCenario } from '@/providers/CenarioProvider'
import type { Principal } from '@/lib/types'
import Titulo from './Titulo'
import LinhaDeRegra from './LinhaDeRegra'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const ABAS = [
  { chave: 'usuarios', rotulo: 'Pessoas', novo: 'nova pessoa' },
  { chave: 'grupos', rotulo: 'Grupos', novo: 'novo grupo' },
  { chave: 'papeis', rotulo: 'Papéis', novo: 'novo papel' },
] as const

export default function Principais() {
  const { cenario, recarregar, escolherIdentidade } = useCenario()
  const [aba, setAba] = useState<'usuarios' | 'grupos' | 'papeis'>('usuarios')
  const [criando, setCriando] = useState(false)
  const [novo, setNovo] = useState('')
  const [erro, setErro] = useState<string>('')

  const lista = cenario?.[aba] ?? []
  const atual = ABAS.find((a) => a.chave === aba)!

  return (
    <>
      <Titulo
        titulo="Pessoas, grupos e papéis"
        explicacao="Quem pode pedir algo. Uma pessoa recebe as regras dos grupos de que faz parte; um papel só vale enquanto alguém o assume."
      />

      <div className="mb-4 flex flex-wrap items-center gap-1">
        {ABAS.map((a) => (
          <Button
            key={a.chave}
            variant={aba === a.chave ? 'default' : 'outline'}
            size="sm"
            onClick={() => {
              setAba(a.chave)
              setCriando(false)
            }}
          >
            {a.rotulo}
          </Button>
        ))}
        {!criando && (
          <Button
            variant="ghost"
            size="sm"
            className="ml-auto"
            onClick={() => setCriando(true)}
          >
            <Plus className="mr-1 h-3 w-3" /> {atual.novo}
          </Button>
        )}
      </div>

      {criando && (
        <form
          className="mb-6 flex flex-wrap items-center gap-2"
          onSubmit={async (e) => {
            e.preventDefault()
            if (!novo.trim()) return
            setErro('')
            try {
              await criarPrincipal(aba, novo.trim())
              setNovo('')
              setCriando(false)
              await recarregar()
            } catch (err) {
              setErro(String(err instanceof Error ? err.message : err))
            }
          }}
        >
          <Input
            autoFocus
            aria-label={`nome: ${atual.novo}`}
            className="w-64"
            placeholder="nome"
            value={novo}
            onChange={(e) => setNovo(e.target.value)}
          />
          <Button type="submit" size="sm">
            criar
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            onClick={() => setCriando(false)}
          >
            cancelar
          </Button>
          {erro && <span className="text-destructive text-sm">{erro}</span>}
        </form>
      )}

      <div className="space-y-3">
        {lista.map((p) => (
          <Cartao
            key={p.id}
            principal={p}
            onMudou={recarregar}
            onAssumir={escolherIdentidade}
          />
        ))}
        {lista.length === 0 && (
          <p className="text-muted-foreground">
            Nenhum ainda. Use “{atual.novo}”, acima.
          </p>
        )}
      </div>
    </>
  )
}

function Cartao({
  principal,
  onMudou,
  onAssumir,
}: {
  principal: Principal
  onMudou: () => Promise<unknown>
  onAssumir: (id: string) => void
}) {
  const { cenario, identidade } = useCenario()
  const [editando, setEditando] = useState(false)
  const [erro, setErro] = useState('')

  const tentar = async (acao: () => Promise<unknown>) => {
    setErro('')
    try {
      await acao()
      await onMudou()
    } catch (e) {
      setErro(String(e instanceof Error ? e.message : e))
    }
  }

  const nomeDoGrupo = (id: string) =>
    cenario?.grupos.find((g) => g.id === id)?.nome ?? id

  return (
    <div className="bg-card rounded-lg border p-4">
      <div className="flex flex-wrap items-center gap-2">
        <strong className="text-base">{principal.nome}</strong>
        <code className="text-muted-foreground text-xs">{principal.id}</code>

        <div className="ml-auto flex items-center gap-1">
          {principal.tipo === 'PAPEL' && identidade?.tipo === 'USUARIO' && (
            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                tentar(async () => {
                  const sessao = await assumirPapel(principal.id, identidade.id)
                  onAssumir(sessao.id)
                })
              }
            >
              <UserPlus className="mr-1 h-3 w-3" /> assumir como{' '}
              {identidade.nome}
            </Button>
          )}
          {principal.tipo !== 'SESSAO' && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setEditando(!editando)}
            >
              {editando ? 'pronto' : 'editar'}
            </Button>
          )}
        </div>
      </div>

      {erro && <p className="text-destructive mt-2 text-sm">{erro}</p>}

      <dl className="mt-3 grid gap-1 text-sm">
        {principal.tipo === 'USUARIO' && (
          <Linha rotulo="Grupos">
            <Etiquetas
              itens={(principal.grupos ?? []).map((g) => ({
                id: g,
                nome: nomeDoGrupo(g),
              }))}
              vazio="nenhum"
              editando={editando}
              rotuloRemover="sair do grupo"
              onRemover={(g) => tentar(() => sairDoGrupo(principal.id, g))}
            />
            {editando && (
              <Escolha
                rotulo="entrar num grupo"
                opcoes={(cenario?.grupos ?? [])
                  .filter((g) => !principal.grupos?.includes(g.id))
                  .map((g) => ({ id: g.id, nome: g.nome }))}
                onEscolher={(g) => tentar(() => entrarNoGrupo(principal.id, g))}
              />
            )}
          </Linha>
        )}
        {principal.tipo === 'GRUPO' && (
          <Linha rotulo="Membros">
            {(principal.membros ?? [])
              .map(
                (id) => cenario?.usuarios.find((u) => u.id === id)?.nome ?? id,
              )
              .join(', ') || 'ninguém'}
          </Linha>
        )}
        {principal.tipo !== 'SESSAO' && (
          <Linha rotulo="Políticas">
            <Etiquetas
              itens={(principal.anexadas ?? []).map((n) => ({
                id: n,
                nome: n,
              }))}
              vazio="nenhuma anexada"
              editando={editando}
              rotuloRemover="desanexar"
              onRemover={(n) =>
                tentar(() => desanexarPolitica(principal.id, n))
              }
            />
            {editando && (
              <Escolha
                rotulo="anexar política"
                opcoes={(cenario?.politicas ?? [])
                  .filter((p) => !principal.anexadas?.includes(p.nome))
                  .map((p) => ({ id: p.nome, nome: p.nome }))}
                onEscolher={(n) =>
                  tentar(() => anexarPolitica(principal.id, n))
                }
              />
            )}
          </Linha>
        )}
      </dl>

      {/* tudo o que o motor percorre para esta pessoa, com a origem de cada
          regra: é o "por que ela pode isso?" respondido antes de perguntar */}
      <details className="mt-3">
        <summary className="cursor-pointer text-sm font-medium">
          Todas as regras que valem para {principal.nome} (
          {principal.efetiva.length})
        </summary>
        <div className="mt-2 space-y-1">
          {principal.efetiva.map((s, i) => (
            <LinhaDeRegra
              key={i}
              regra={s}
              origem={
                s.origem === 'inline' ? 'regra própria' : `de ${s.origem}`
              }
              fim={
                editando &&
                s.origem === 'inline' && (
                  <button
                    className="hover:text-destructive"
                    aria-label="remover regra"
                    onClick={() =>
                      tentar(() => removerClausula(principal.id, s.sid))
                    }
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )
              }
            />
          ))}
          {principal.efetiva.length === 0 && (
            <p className="text-muted-foreground text-sm">
              Nenhuma regra: {principal.nome} não pode nada.
            </p>
          )}
        </div>
      </details>

      {principal.tipo === 'PAPEL' && (principal.confianca?.length ?? 0) > 0 && (
        <details className="mt-2">
          <summary className="cursor-pointer text-sm font-medium">
            Quem pode assumir este papel ({principal.confianca!.length})
          </summary>
          <div className="mt-2 space-y-1">
            {principal.confianca!.map((s, i) => (
              <LinhaDeRegra key={i} regra={s} />
            ))}
          </div>
        </details>
      )}

      {editando && (
        <div className="mt-4 border-t pt-3">
          <Button
            size="sm"
            variant="ghost"
            className="text-destructive"
            onClick={() => tentar(() => apagarPrincipal(principal.id))}
          >
            <Trash2 className="mr-1 h-3.5 w-3.5" /> apagar {principal.nome}
          </Button>
        </div>
      )}
    </div>
  )
}

function Linha({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <dt className="text-muted-foreground w-20">{rotulo}</dt>
      <dd className="flex flex-wrap items-center gap-1.5">{children}</dd>
    </div>
  )
}

function Etiquetas({
  itens,
  vazio,
  editando,
  rotuloRemover,
  onRemover,
}: {
  itens: { id: string; nome: string }[]
  vazio: string
  editando: boolean
  rotuloRemover: string
  onRemover: (id: string) => void
}) {
  if (itens.length === 0)
    return <span className="text-muted-foreground">{vazio}</span>
  return (
    <>
      {itens.map((item) => (
        <span
          key={item.id}
          className="bg-secondary inline-flex items-center gap-1 rounded px-2 py-0.5"
        >
          {item.nome}
          {editando && (
            <button
              className="hover:text-destructive"
              aria-label={`${rotuloRemover}: ${item.nome}`}
              onClick={() => onRemover(item.id)}
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </span>
      ))}
    </>
  )
}

function Escolha({
  rotulo,
  opcoes,
  onEscolher,
}: {
  rotulo: string
  opcoes: { id: string; nome: string }[]
  onEscolher: (id: string) => void
}) {
  if (opcoes.length === 0) return null
  return (
    <Select value="" onValueChange={onEscolher}>
      <SelectTrigger className="h-7 w-44 text-xs" aria-label={rotulo}>
        <SelectValue placeholder={`+ ${rotulo}`} />
      </SelectTrigger>
      <SelectContent>
        {opcoes.map((o) => (
          <SelectItem key={o.id} value={o.id}>
            {o.nome}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
