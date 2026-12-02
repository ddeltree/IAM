import { useState } from 'react'
import useSWR from 'swr'
import { Check, X } from 'lucide-react'
import { simular } from '@/lib/api'
import { doDocumento, legivel, nomeDoOperador, type No } from '@/lib/condicao'
import { useCenario } from '@/providers/CenarioProvider'
import type { ClausulaAvaliada, Simulacao } from '@/lib/types'
import Titulo from './Titulo'
import SeletorDePermissao from './SeletorDePermissao'
import LinhaDeRegra, { Efeito } from './LinhaDeRegra'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

/**
 * Perguntar: o `SimulatePrincipalPolicy` da AWS.
 *
 * A resposta vem em três camadas, da mais curta à mais completa: o veredito, a
 * regra que importa com os valores que ela comparou, e (recolhido) tudo o que o
 * motor considerou. Sem a segunda, "a condição não passou" não diz qual valor
 * foi comparado com qual.
 */
export default function Simulador() {
  const { cenario, identidade } = useCenario()
  const [permissao, setPermissao] = useState<{
    acao: string
    tipo: string
  } | null>(null)
  const [recurso, setRecurso] = useState<string>('')
  const [chave, setChave] = useState('')
  const [valor, setValor] = useState('')

  const doTipo = (cenario?.recursos ?? []).filter(
    (r) => !permissao || r.tipo === permissao.tipo,
  )

  const pergunta =
    identidade && permissao
      ? {
          principal: identidade.id,
          acao: permissao.acao,
          tipo: permissao.tipo,
          recurso: recurso || null,
          chaves: chave ? { [chave]: valor } : undefined,
        }
      : null

  const { data: resposta, error } = useSWR(
    pergunta ? ['simular', JSON.stringify(pergunta)] : null,
    () => simular(pergunta!),
  )

  return (
    <>
      <Titulo
        titulo="Perguntar"
        explicacao="Quem pergunta está no topo da tela. O motor responde, e mostra por quê."
      />

      <div className="bg-card mb-6 rounded-lg border p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-lg">
          <strong>{identidade?.nome ?? '—'}</strong>
          <span>pode</span>
          <div className="text-sm">
            <SeletorDePermissao
              valor={permissao}
              onChange={setPermissao}
              rotulo="ação"
            />
          </div>
          <span>em</span>
          <div className="text-sm">
            <Select
              value={recurso || 'nenhum'}
              onValueChange={(v) => setRecurso(v === 'nenhum' ? '' : v)}
            >
              <SelectTrigger aria-label="recurso">
                <SelectValue placeholder="nenhum específico" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="nenhum">nenhum específico</SelectItem>
                {doTipo.map((r) => (
                  <SelectItem key={r.ref} value={r.ref}>
                    {r.ref}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <span>?</span>
        </div>

        {/* o que só quem chama sabe (ip, horário): raro numa demonstração,
            então fica recolhido */}
        <details className="mt-4">
          <summary className="text-muted-foreground cursor-pointer text-sm">
            Dados extras da requisição (opcional)
          </summary>
          <div className="mt-2 flex flex-wrap items-end gap-2">
            <div className="grid gap-1">
              <Label className="text-xs" htmlFor="chave-requisicao">
                Chave
              </Label>
              <Input
                id="chave-requisicao"
                className="w-48"
                placeholder="ip"
                value={chave}
                onChange={(e) => setChave(e.target.value)}
              />
            </div>
            <div className="grid gap-1">
              <Label className="text-xs" htmlFor="valor-requisicao">
                Valor
              </Label>
              <Input
                id="valor-requisicao"
                className="w-48"
                placeholder="10.0.0.1"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
              />
            </div>
          </div>
        </details>
      </div>

      {!permissao && (
        <p className="text-muted-foreground">
          Escolha uma ação para fazer a pergunta.
        </p>
      )}
      {error != null && <p className="text-destructive">{String(error)}</p>}

      {resposta && (
        <div className="space-y-8">
          <Veredito resposta={resposta} />
          <PorQue resposta={resposta} />
          <Tudo resposta={resposta} />
        </div>
      )}
    </>
  )
}

function Veredito({ resposta }: { resposta: Simulacao }) {
  const sid = resposta.decisiva?.sid
  const origem = resposta.origem
  return (
    <section
      className={
        'rounded-lg border-2 p-5 ' +
        (resposta.permitido
          ? 'border-emerald-600/50 bg-emerald-500/5'
          : 'border-destructive/40 bg-destructive/5')
      }
    >
      <div className="flex items-center gap-2">
        {resposta.permitido ? (
          <Check className="h-6 w-6 text-emerald-700" aria-hidden />
        ) : (
          <X className="text-destructive h-6 w-6" aria-hidden />
        )}
        <strong className="text-2xl">
          {resposta.permitido ? 'Pode' : 'Não pode'}
        </strong>
      </div>
      <p className="mt-2">
        {resposta.tipo === 'PERMITIDO' && (
          <>
            A regra <code className="text-sm">{sid}</code>, de{' '}
            <strong>{origem}</strong>, permite.
          </>
        )}
        {resposta.tipo === 'NEGACAO_EXPLICITA' && (
          <>
            A regra <code className="text-sm">{sid}</code>, de{' '}
            <strong>{origem}</strong>, proíbe. Uma proibição vence qualquer
            permissão.
          </>
        )}
        {resposta.tipo === 'NEGACAO_PADRAO' &&
          'Nenhuma regra permite. Quando nada permite, a resposta é não.'}
      </p>
    </section>
  )
}

/** As regras que alcançam este recurso, cada uma com o que a condição comparou. */
function PorQue({ resposta }: { resposta: Simulacao }) {
  const ctx = resposta.contexto
  const relevantes = resposta.clausulas.filter((c) => c.alcancaORecurso)
  const origem = ctx['sessao:origemNome']?.[0] ?? ctx['sessao:origem']?.[0]

  return (
    <section>
      <h2 className="mb-1 text-lg font-semibold">Por quê</h2>
      <p className="text-muted-foreground mb-4 text-sm">
        Quem pede:{' '}
        <strong className="text-foreground">
          {ctx['principal:name']?.[0]}
        </strong>{' '}
        <code className="text-xs">{ctx['principal:id']?.[0]}</code>
        {origem && (
          <>
            {' '}
            · uma sessão, em nome de{' '}
            <strong className="text-foreground">{origem}</strong>
          </>
        )}
      </p>

      {relevantes.length === 0 ? (
        <p>
          {resposta.clausulas.length === 0
            ? 'Nenhuma regra fala desta ação.'
            : 'As regras sobre esta ação miram outros recursos.'}
        </p>
      ) : (
        <div className="space-y-3">
          {relevantes.map((c, i) => (
            <RegraExplicada key={i} clausula={c} contexto={ctx} />
          ))}
        </div>
      )}
    </section>
  )
}

function RegraExplicada({
  clausula,
  contexto,
}: {
  clausula: ClausulaAvaliada
  contexto: Record<string, string[]>
}) {
  const comparacoes = folhas(doDocumento(clausula.condition))
  const estado = clausula.decisiva
    ? { texto: 'decidiu', cor: 'bg-primary text-primary-foreground' }
    : clausula.condicaoPassou
      ? { texto: 'condição passou', cor: 'bg-emerald-500/15 text-emerald-800' }
      : { texto: 'condição não passou', cor: 'bg-amber-500/20 text-amber-900' }

  return (
    <div
      className={
        'bg-card rounded-lg border p-4 ' +
        (clausula.decisiva ? 'border-primary' : '')
      }
    >
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Efeito effect={clausula.effect} />
        <code className="text-xs">{clausula.action}</code>
        <span className="text-muted-foreground">sobre</span>
        <code className="text-xs">{clausula.resource}</code>
        <span className="text-muted-foreground">
          · regra <code className="text-xs">{clausula.sid}</code>, de{' '}
          <strong className="text-foreground">{clausula.origem}</strong>
        </span>
        <span
          className={
            'ml-auto rounded px-2 py-0.5 text-xs font-medium ' + estado.cor
          }
        >
          {estado.texto}
        </span>
      </div>

      <div className="mt-3">
        <p className="text-muted-foreground mb-1 text-xs">
          O que a condição comparou
        </p>
        {comparacoes.length === 0 ? (
          <p className="text-sm">
            Nada: esta regra não tem condição, vale sempre.
          </p>
        ) : (
          <div className="grid gap-1">
            {comparacoes.map((cmp, i) => (
              <div
                key={i}
                className="flex flex-wrap items-baseline gap-x-2 font-mono text-sm"
              >
                <Valor chave={cmp.chave} contexto={contexto} />
                <span className="text-muted-foreground font-sans">
                  {legivel(nomeDoOperador(cmp))}
                </span>
                {cmp.valores.map((v, j) => {
                  const variavel = /^\$\{(.+)\}$/.exec(v)?.[1]
                  return variavel ? (
                    <Valor key={j} chave={variavel} contexto={contexto} />
                  ) : (
                    <strong key={j}>{v}</strong>
                  )
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/** Uma chave e o valor que ela tinha nesta pergunta: `recurso:dono` ana. */
function Valor({
  chave,
  contexto,
}: {
  chave: string
  contexto: Record<string, string[]>
}) {
  const valores = contexto[chave] ?? []
  return (
    <span>
      <span className="text-muted-foreground">{chave}</span>{' '}
      <strong>{valores.length ? valores.join(', ') : '(vazio)'}</strong>
    </span>
  )
}

/** As comparações de uma condição, achatadas: é o que a tela lista. */
function folhas(no: No): Extract<No, { tipo: 'comparacao' }>[] {
  switch (no.tipo) {
    case 'comparacao':
      return [no]
    case 'todas':
    case 'alguma':
      return no.filhos.flatMap(folhas)
    case 'negacao':
      return folhas(no.filho)
    default:
      return []
  }
}

/** Tudo o que o motor considerou, para quem quiser conferir. */
function Tudo({ resposta }: { resposta: Simulacao }) {
  return (
    <details>
      <summary className="text-muted-foreground cursor-pointer text-sm">
        Ver todas as regras sobre esta ação e todos os valores conhecidos
      </summary>
      <div className="mt-3 space-y-4">
        <div className="space-y-1">
          {resposta.clausulas.map((c, i) => (
            <LinhaDeRegra
              key={i}
              regra={c}
              origem={`de ${c.origem}`}
              fim={c.alcancaORecurso ? null : <span>mira outro recurso</span>}
            />
          ))}
        </div>
        <table className="bg-card w-full overflow-hidden rounded-lg border text-sm">
          <tbody>
            {Object.entries(resposta.contexto).map(([chave, valores]) => (
              <tr key={chave} className="border-b last:border-0">
                <td className="text-muted-foreground w-72 px-4 py-1.5 font-mono text-xs">
                  {chave}
                </td>
                <td className="px-4 py-1.5 font-mono text-xs">
                  {valores.length === 0 ? '(vazio)' : valores.join(', ')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  )
}
