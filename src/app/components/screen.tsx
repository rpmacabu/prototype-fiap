import type { ReactNode } from 'react'
import { useNavigate } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowLeft01Icon } from '@hugeicons/core-free-icons'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { StatusBar } from '../system/status-bar'

/**
 * Base de toda tela (adaptada do demo-hub/app-vendas). Cuida da área segura em cima (barra de status ou notch) e do
 * teclado: a área rolável reserva embaixo o que a tab bar (por cima, no AppViewport) ou o teclado cobrem; nas telas sem
 * tab bar (detalhe da aula, reserva feita), a área segura de baixo.
 */
export function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden bg-background">
      <StatusBar />
      <div
        className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain transition-[padding-bottom] duration-200"
        style={{
          paddingTop: 'var(--safe-top)',
          // A tab bar fica por cima da tela (AppViewport): a área rolável reserva a altura dela, ou a área segura nas telas
          // sem ela, ou o teclado, o que for maior.
          paddingBottom: 'max(var(--tabbar-h), var(--screen-safe-bottom, 0px), var(--kb, 0px))',
        }}
      >
        {/* `shrink-0`: sem ele o conteúdo encolhia até a altura da área rolável e o resto vazava por baixo, sem o pb-6
            no fim (o último card colava na tab bar). */}
        <div className={cn('flex min-h-full shrink-0 flex-col gap-6 px-6 pt-2 pb-6 *:shrink-0', className)}>{children}</div>
      </div>
    </div>
  )
}

/**
 * Título da tela, com o voltar quando ela foi aberta a partir de outra. Mesma altura do cabeçalho da Início (data +
 * saudação, 52px): assim a busca fica no mesmo lugar na Início e na Buscar, e os títulos não pulam ao trocar de aba.
 */
export function Header({ title, back }: { title: string; back?: boolean }) {
  const navigate = useNavigate()
  return (
    <header className="flex min-h-13 items-center gap-2">
      {back && (
        <Button variant="ghost" size="icon-lg" className="-ml-2" aria-label="Voltar" onClick={() => navigate(-1)}>
          <HugeiconsIcon icon={ArrowLeft01Icon} strokeWidth={2} className="size-6" />
        </Button>
      )}
      <h1 className="font-heading text-2xl font-semibold tracking-tight">{title}</h1>
    </header>
  )
}

/** Título de uma seção da tela, com uma ação à direita (ex.: "Ver todas"). */
export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <h2 className="font-heading text-lg font-medium">{children}</h2>
      {action}
    </div>
  )
}
