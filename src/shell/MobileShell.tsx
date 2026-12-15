import { useEffect, useState } from 'react'
import { useStore } from '@/app/store'
import { HugeiconsIcon } from '@hugeicons/react'
import { CheckListIcon } from '@hugeicons/core-free-icons'
import { DeviceProvider } from '@/core/device'
import { AppViewport } from '@/app/AppViewport'
import { Button } from '@/components/ui/button'
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { RestartButton, TaskLock, TasksList } from './TasksPanel'
import { setFavicon } from './favicon'

/**
 * Versão celular: o app na tela inteira, sem moldura, barra de status, indicador de gestos nem teclado simulado (quem
 * desenha isso é o próprio sistema). As tarefas do teste abrem num bottom sheet pelo botão flutuante.
 */
export function MobileShell() {
  // Sem painel aqui: o favicon segue o tema escolhido no desktop (escuro por padrão).
  useEffect(() => {
    let dark = true
    try {
      dark = localStorage.getItem('fiap:panel-theme') !== 'light'
    } catch {
      /* sem storage: fica o escuro */
    }
    setFavicon(dark)
  }, [])
  // Fora de uma tarefa (antes do "Começar", entre uma e outra, no fim), a folha abre sozinha; fechada, a tela fica
  // bloqueada com "Toque para ver a tarefa".
  const { taskStarted } = useStore()
  const [open, setOpen] = useState(!taskStarted)
  const [wasStarted, setWasStarted] = useState(taskStarted)
  if (wasStarted !== taskStarted) {
    setWasStarted(taskStarted)
    if (!taskStarted) setOpen(true)
  }
  return (
    <DeviceProvider device={null}>
      <div className="relative h-dvh overflow-clip">
        <AppViewport />
        <TaskLock title="Leia a tarefa" description="Toque aqui para ver a tarefa."
          doneDescription="Toque em Recomeçar para o próximo teste." onClick={() => setOpen(true)} />
        <Button
          variant="secondary"
          size="icon-lg"
          aria-label="Ver as tarefas do teste"
          className="absolute right-4 z-40 shadow-lg"
          style={{ bottom: 'calc(60px + env(safe-area-inset-bottom, 0px) + 16px)' }}
          onClick={() => setOpen(true)}
        >
          <HugeiconsIcon icon={CheckListIcon} strokeWidth={2} />
        </Button>
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerContent>
            <DrawerHeader className="flex-row items-center justify-between text-left">
              <DrawerTitle className="text-lg">Tarefas do teste</DrawerTitle>
              <RestartButton className="-mr-2" />
            </DrawerHeader>
            <div className="overflow-y-auto px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <TasksList onStart={() => setOpen(false)} />
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </DeviceProvider>
  )
}
