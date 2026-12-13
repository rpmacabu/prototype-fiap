import { useNavigate } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { RefreshIcon } from '@hugeicons/core-free-icons'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { cn } from '@/lib/utils'
import { TASKS } from '@/app/data'
import { store, useStore } from '@/app/store'
import { resetSearchFilters } from '@/app/screens/Search'

/**
 * As tarefas do teste de usabilidade (roteiro-teste.md), para a pessoa lembrar o que tem que fazer. Marcar é só um
 * lembrete; "Recomeçar" zera as reservas e volta para a Início, para o próximo participante.
 */
export function TasksList() {
  const { tasksDone } = useStore()
  return (
    <ol className="flex flex-col gap-4">
      {TASKS.map((t, i) => {
        const done = tasksDone.includes(t.id)
        return (
          <li key={t.id} className="flex gap-3">
            <Checkbox id={`task-${t.id}`} checked={done} onCheckedChange={() => store.toggleTask(t.id)} className="mt-0.5" />
            <label htmlFor={`task-${t.id}`} className={cn('flex cursor-pointer flex-col gap-1 text-sm', done && 'text-muted-foreground line-through')}>
              <span className="font-medium">
                {i + 1}. {t.title}
              </span>
              <span className={cn(!done && 'text-muted-foreground')}>{t.text}</span>
            </label>
          </li>
        )
      })}
    </ol>
  )
}

export function RestartButton({ onDone, className }: { onDone?: () => void; className?: string }) {
  const navigate = useNavigate()
  return (
    <Button
      variant="outline"
      className={className}
      onClick={() => {
        store.reset()
        resetSearchFilters()
        navigate('/', { state: { transition: 'none' } })
        onDone?.()
      }}
    >
      <HugeiconsIcon icon={RefreshIcon} strokeWidth={2} data-icon="inline-start" />
      Recomeçar teste
    </Button>
  )
}
