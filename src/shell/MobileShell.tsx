import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { CheckListIcon } from '@hugeicons/core-free-icons'
import { DeviceProvider } from '@/core/device'
import { AppViewport } from '@/app/AppViewport'
import { Button } from '@/components/ui/button'
import { Drawer, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { RestartButton, TasksList } from './TasksPanel'

/**
 * Versão celular: o app na tela inteira, sem moldura, barra de status, indicador de gestos nem teclado simulado (quem
 * desenha isso é o próprio sistema). As tarefas do teste abrem num bottom sheet pelo botão flutuante.
 */
export function MobileShell() {
  const [open, setOpen] = useState(false)
  return (
    <DeviceProvider device={null}>
      <div className="relative h-dvh overflow-clip">
        <AppViewport />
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
            <DrawerHeader className="text-left">
              <DrawerTitle className="text-lg">Tarefas do teste</DrawerTitle>
              <DrawerDescription>Faça uma de cada vez.</DrawerDescription>
            </DrawerHeader>
            <div className="overflow-y-auto px-4 pt-4">
              <TasksList />
            </div>
            <DrawerFooter className="pt-6 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <RestartButton onDone={() => setOpen(false)} />
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </div>
    </DeviceProvider>
  )
}
