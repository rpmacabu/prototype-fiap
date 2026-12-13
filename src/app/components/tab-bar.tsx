import { useLocation, useNavigate } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Home01Icon, Search01Icon, UserIcon } from '@hugeicons/core-free-icons'
import { cn } from '@/lib/utils'

const TABS = [
  { path: '/', label: 'Início', icon: Home01Icon },
  { path: '/buscar', label: 'Buscar', icon: Search01Icon },
  { path: '/agenda', label: 'Agenda', icon: Calendar03Icon },
  { path: '/perfil', label: 'Perfil', icon: UserIcon },
]

export const TAB_PATHS = TABS.map((t) => t.path)

/** Altura da tab bar, sem a área segura de baixo. */
export const TAB_BAR_HEIGHT = 60

/** Aba ativa: a da rota; telas abertas a partir da busca (detalhe, reserva) ficam na Buscar, como no Figma. */
const activeTab = (pathname: string) =>
  TAB_PATHS.includes(pathname) ? pathname : pathname.startsWith('/aula') || pathname.startsWith('/reserva') ? '/buscar' : '/'

/**
 * Tab bar (componente local do Figma): Início, Buscar, Agenda e Perfil. Trocar de aba não anima, como no iOS.
 * `hidden`: fora das abas (detalhe da aula, reserva feita) ela desce e some, junto com a transição da página.
 */
export function TabBar({ hidden = false }: { hidden?: boolean }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const active = activeTab(pathname)
  return (
    // Fica por cima das telas, presa embaixo, e desce para fora com a curva e a duração das páginas (0,5 s). Não muda a
    // altura de nada: cada tela já reserva (ou não) o espaço dela pelo --tabbar-h, que vem da rota de destino. Antes a
    // altura dela ia a 0 durante a transição e o rodapé do detalhe (Reservar aula) entrava alto e descia depois.
    <div
      aria-hidden={hidden || undefined}
      inert={hidden}
      className="absolute inset-x-0 bottom-0 z-30 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
      style={{ transform: hidden ? 'translateY(100%)' : 'translateY(0)' }}
    >
    <nav
      aria-label="Navegação principal"
      className="relative z-30 grid grid-cols-4 border-t bg-background"
      style={{ height: `calc(${TAB_BAR_HEIGHT}px + var(--safe-bottom))`, paddingBottom: 'var(--safe-bottom)' }}
    >
      {TABS.map((t) => {
        const on = t.path === active
        return (
          <button
            key={t.path}
            type="button"
            aria-current={on ? 'page' : undefined}
            onClick={() => pathname !== t.path && navigate(t.path, { state: { transition: 'none' } })}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 text-xs transition-colors',
              on ? 'font-medium text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <HugeiconsIcon icon={t.icon} strokeWidth={on ? 2 : 1.5} className="size-6" />
            {t.label}
          </button>
        )
      })}
    </nav>
    </div>
  )
}
