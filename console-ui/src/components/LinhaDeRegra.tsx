import type { ReactNode } from 'react'
import { resumir } from '@/lib/condicao'
import type { Statement } from '@/lib/types'

/** ALLOW e DENY, ditos como a plateia lê: permite e proíbe. */
export function Efeito({ effect }: { effect: Statement['effect'] }) {
  return (
    <span
      className={
        'rounded px-1.5 py-0.5 text-xs font-medium ' +
        (effect === 'ALLOW'
          ? 'bg-emerald-500/15 text-emerald-800'
          : 'bg-destructive/15 text-destructive')
      }
    >
      {effect === 'ALLOW' ? 'permite' : 'proíbe'}
    </span>
  )
}

/**
 * Uma regra (cláusula) em uma linha: o efeito, a ação, o recurso e a condição.
 * É a mesma linha em Pessoas, Políticas e Recursos, para que a regra se leia
 * igual onde quer que apareça.
 */
export default function LinhaDeRegra({
  regra,
  origem,
  fim,
}: {
  regra: Statement
  origem?: ReactNode
  fim?: ReactNode
}) {
  return (
    <div className="bg-muted/50 flex flex-wrap items-center gap-x-2 gap-y-1 rounded-md px-3 py-1.5 text-sm">
      <Efeito effect={regra.effect} />
      <code className="text-xs">{regra.action}</code>
      <span className="text-muted-foreground">sobre</span>
      <code className="text-xs">{regra.resource}</code>
      <span className="text-muted-foreground">
        {regra.condition ? (
          <>
            se <code className="text-xs">{resumir(regra.condition)}</code>
          </>
        ) : (
          'sempre'
        )}
      </span>
      {(origem || fim) && (
        <span className="text-muted-foreground ml-auto flex items-center gap-2 text-xs">
          {origem}
          {fim}
        </span>
      )}
    </div>
  )
}
