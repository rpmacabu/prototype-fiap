/**
 * Ícones do teste (src/assets/task-icons, enviados pelo Rafael), na cor do texto (currentColor). Cada um é desenhado
 * numa caixa quadrada, centralizado e sem distorcer (dois têm viewBox 25 × 24). A ordem é a da animação de troca: a
 * agenda (marcar horário), o coração, a esteira, o halter e o rosto por último.
 */
import { cn } from '@/lib/utils'
import heartPlus from '@/assets/task-icons/heart-plus.svg?raw'
import treadmill from '@/assets/task-icons/treadmill.svg?raw'
import weight from '@/assets/task-icons/weight.svg?raw'
import relieved from '@/assets/task-icons/relieved.svg?raw'
import calendarTime from '@/assets/task-icons/calendar-time.svg?raw'

// `size-full` no próprio <svg>: ocupa a caixa (e escapa do tamanho padrão que o EmptyMedia dá a qualquer svg).
const sized = (svg: string) => svg.replace('<svg ', '<svg class="size-full" ')
export const TEST_ICONS = {
  heartPlus: sized(heartPlus),
  treadmill: sized(treadmill),
  weight: sized(weight),
  calendarTime: sized(calendarTime),
  relieved: sized(relieved),
}
export type TestIconName = keyof typeof TEST_ICONS
export const CYCLE_ORDER: TestIconName[] = ['calendarTime', 'heartPlus', 'treadmill', 'weight', 'relieved']

export function TestIcon({ name, className }: { name: TestIconName; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn('flex shrink-0 items-center justify-center', className)}
      dangerouslySetInnerHTML={{ __html: TEST_ICONS[name] }}
    />
  )
}
