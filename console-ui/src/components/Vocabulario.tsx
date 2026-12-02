import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { declararPermissao, removerPermissao } from '@/lib/api'
import { useCenario } from '@/providers/CenarioProvider'
import { useVocabulario } from '@/hooks/useVocabulario'
import Titulo from './Titulo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

/**
 * O vocabulário: quais ações existem, sobre que tipos.
 *
 * Declarar o par, e não cruzar tudo automaticamente, é decisão: o produto
 * cartesiano encheria o simulador e as permissões efetivas de perguntas sem
 * sentido, e o catálogo deixaria de ser uma lista do que existe para virar uma
 * lista do que é combinável.
 */
export default function Vocabulario() {
  const { cenario, recarregar } = useCenario()
  const { chaves } = useVocabulario()
  const [acao, setAcao] = useState('')
  const [tipo, setTipo] = useState('')
  const [semAlvo, setSemAlvo] = useState(false)
  const [erro, setErro] = useState('')
  const [criando, setCriando] = useState(false)

  return (
    <>
      <Titulo
        titulo="Vocabulário"
        explicacao="As ações e os tipos de recurso deste console. Nada disto está no código: foi digitado aqui, e por isso o mesmo núcleo serve a qualquer domínio."
        acao={
          !criando && (
            <Button size="sm" onClick={() => setCriando(true)}>
              <Plus className="mr-1 h-3 w-3" /> nova ação
            </Button>
          )
        }
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="mb-3 font-semibold">Ações declaradas</h2>

          {criando && (
            <form
              className="bg-card mb-4 flex flex-wrap items-end gap-3 rounded-lg border p-4"
              onSubmit={async (e) => {
                e.preventDefault()
                setErro('')
                if (!acao.trim() || !tipo.trim())
                  return setErro('Informe a ação e o tipo')
                try {
                  await declararPermissao(
                    acao.trim(),
                    tipo.trim().toUpperCase(),
                    semAlvo,
                  )
                  setAcao('')
                  setCriando(false)
                  await recarregar()
                } catch (err) {
                  setErro(String(err instanceof Error ? err.message : err))
                }
              }}
            >
              <div className="grid gap-1">
                <Label className="text-xs" htmlFor="nova-acao">
                  Ação
                </Label>
                <Input
                  id="nova-acao"
                  autoFocus
                  className="h-8 w-44"
                  value={acao}
                  onChange={(e) => setAcao(e.target.value)}
                  placeholder="LER"
                />
              </div>
              <div className="grid gap-1">
                <Label className="text-xs" htmlFor="novo-tipo">
                  Sobre o tipo
                </Label>
                <Input
                  id="novo-tipo"
                  className="h-8 w-44"
                  value={tipo}
                  onChange={(e) => setTipo(e.target.value)}
                  placeholder="BUCKET"
                />
              </div>
              <label className="flex h-8 items-center gap-2 text-xs">
                <input
                  type="checkbox"
                  checked={semAlvo}
                  onChange={(e) => setSemAlvo(e.target.checked)}
                />
                não aponta um recurso (como criar)
              </label>
              <Button type="submit" size="sm">
                declarar
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => setCriando(false)}
              >
                cancelar
              </Button>
            </form>
          )}
          {erro && <p className="text-destructive mb-3 text-sm">{erro}</p>}

          <div className="space-y-1">
            {(cenario?.permissoes ?? []).map((p) => (
              <div
                key={p.rotulo}
                className="bg-card flex items-center gap-2 rounded border px-3 py-1.5 text-sm"
              >
                <code className="text-xs">{p.acao}</code>
                <span className="text-muted-foreground text-xs">sobre</span>
                <code className="text-xs">{p.tipo}</code>
                {cenario?.semAlvo.some((s) => s.rotulo === p.rotulo) && (
                  <span className="bg-muted rounded px-1.5 py-0.5 text-xs">
                    sem recurso
                  </span>
                )}
                <Button
                  size="icon"
                  variant="ghost"
                  className="ml-auto h-7 w-7"
                  aria-label={`remover ${p.rotulo}`}
                  onClick={async () => {
                    await removerPermissao(p.acao, p.tipo)
                    await recarregar()
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-1 font-semibold">O que as regras podem ler</h2>
          <p className="text-muted-foreground mb-3 text-sm">
            As chaves que uma condição pode comparar. Cada atributo de recurso
            novo acrescenta as suas.
          </p>
          <div className="bg-card grid gap-1 rounded-lg border p-3">
            {chaves.map((chave) => (
              <code key={chave} className="text-xs">
                {chave}
              </code>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
