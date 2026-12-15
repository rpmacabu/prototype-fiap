import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowUp01Icon, CheckListIcon } from '@hugeicons/core-free-icons'
import { TASKS } from '@/app/data'
import { useStore } from '@/app/store'
import { DeviceProvider } from '@/core/device'
import { AppViewport } from '@/app/AppViewport'
import { Button } from '@/components/ui/button'
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { RestartButton, TaskLock, TasksList } from './TasksPanel'
import { setFavicon } from './favicon'

/**
 * Versão celular: o app na tela inteira, sem moldura, barra de status, indicador de gestos nem teclado simulado (quem
 * desenha isso é o próprio sistema). As tarefas do teste ficam num bottom sheet:
 * - fora de uma tarefa (antes do "Começar", entre uma e outra, no fim), ele fica aberto e não fecha, sobre o app
 *   desfocado: é só ler e tocar em Começar;
 * - durante a tarefa, ele se recolhe numa pílula ("Tarefa 1 de 4") acima da tab bar; tocar nela reabre o texto da
 *   tarefa com Pular e Terminei.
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
  const { taskStarted, taskIndex } = useStore()
  const reduce = useReducedMotion()
  // `expanded`: a pílula foi tocada durante a tarefa. Fora dela, a folha fica aberta de qualquer jeito.
  const [expanded, setExpanded] = useState(false)
  const open = !taskStarted || expanded
  const task = TASKS[taskIndex]
  return (
    <DeviceProvider device={null}>
      <div className="relative h-dvh overflow-clip">
        <AppViewport />
        {/* Só o desfoque (abaixo da folha, z-40): segura toque e rolagem do app enquanto a pessoa lê a tarefa. */}
        <TaskLock bare className="z-40" />
        <AnimatePresence>
          {taskStarted && !expanded && task && (
            <motion.div
              key="pill"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute right-4 z-40"
              style={{ bottom: 'calc(60px + env(safe-area-inset-bottom, 0px) + 16px)' }}
            >
              <Button
                variant="secondary"
                size="lg"
                className="rounded-full pr-3 shadow-lg"
                aria-label={`Ver a tarefa ${taskIndex + 1} de ${TASKS.length}: ${task.title}`}
                onClick={() => setExpanded(true)}
              >
                <HugeiconsIcon icon={CheckListIcon} strokeWidth={2} data-icon="inline-start" />
                Tarefa {taskIndex + 1} de {TASKS.length}
                <HugeiconsIcon icon={ArrowUp01Icon} strokeWidth={2} data-icon="inline-end" className="text-muted-foreground" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
        <Drawer
          open={open}
          // Fora de uma tarefa a folha não fecha (nem arrastando para baixo); durante, fecha e volta a ser a pílula.
          onOpenChange={(next) => {
            if (taskStarted) setExpanded(next)
          }}
        >
          <DrawerContent>
            <DrawerHeader className="flex-row items-center justify-between text-left">
              <DrawerTitle className="text-lg">Tarefas do teste</DrawerTitle>
              <RestartButton className="-mr-2" />
            </DrawerHeader>
            <div className="overflow-y-auto px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <TasksList onStart={() => setExpanded(false)} />
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </DeviceProvider>
  )
}
