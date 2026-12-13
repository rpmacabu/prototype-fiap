import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon, CheckListIcon, MinusSignIcon, Moon02Icon, PlusSignIcon, Sun03Icon } from '@hugeicons/core-free-icons'
import { cn } from '@/lib/utils'
import { DEVICE_MODELS, DeviceProvider, deviceModel } from '@/core/device'
import { AppViewport } from '@/app/AppViewport'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DeviceFrame } from './DeviceFrame'
import { OsIcon } from './OsIcon'
import { useKeepAppFocus } from './keep-app-focus'
import { RestartButton, TasksList } from './TasksPanel'

const read = (key: string) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* sem storage: vale só nesta aba */
  }
}

/** Zoom do celular, por cima do tamanho que cabe na tela: só para aumentar, até 150%. */
const ZOOM_STEPS = [1, 1.25, 1.5]

/**
 * Versão desktop: o celular na moldura, no meio do canvas. Em cima à direita, o aparelho (iPhone 18 Pro ou Galaxy S25, em
 * abas com o logo do sistema) e o tema do painel (escuro por padrão); embaixo à direita, o zoom; à esquerda, o card
 * com as tarefas do teste (fecha e abre pelo botão Tarefas).
 */
export function Simulator() {
  useKeepAppFocus()
  const [deviceId, setDeviceId] = useState(() => deviceModel(read('fiap:device')).id)
  const device = deviceModel(deviceId)
  // Zoom: por padrão, o passo que mais se aproxima de preencher o canvas sem passar dele (com a janela grande, o
  // celular cresce para 125% ou 150%). Escolhido nos botões, fica salvo; o botão do meio volta para o automático.
  const [room, setRoom] = useState(1)
  const [chosenZoom, setChosenZoom] = useState<number | null>(() => {
    const z = Number(read('fiap:zoom-choice'))
    return ZOOM_STEPS.includes(z) ? z : null
  })
  const autoZoom = ZOOM_STEPS.filter((s) => s <= Math.max(1, room) + 0.001).at(-1) ?? 1
  const zoom = chosenZoom ?? autoZoom
  const [tasksOpen, setTasksOpen] = useState(() => read('fiap:tasks') !== 'closed')

  const pickDevice = (id: string) => {
    setDeviceId(id)
    write('fiap:device', id)
  }
  const pickZoom = (z: number | null) => {
    setChosenZoom(z)
    write('fiap:zoom-choice', z === null ? '' : String(z))
  }
  const toggleTasks = (open: boolean) => {
    setTasksOpen(open)
    write('fiap:tasks', open ? 'open' : 'closed')
  }
  const i = ZOOM_STEPS.indexOf(zoom)

  // Modo escuro só do painel (fundo, tarefas, aparelho, zoom): o celular continua no tema dele. Começa escuro; o claro
  // fica salvo quando escolhido. A classe `dark` vai em cada peça do painel, não na raiz, para não escurecer o app.
  const [panelDark, setPanelDark] = useState(() => read('fiap:panel-theme') !== 'light')
  const togglePanelTheme = () => {
    setPanelDark(!panelDark)
    write('fiap:panel-theme', panelDark ? 'light' : 'dark')
  }
  // `text-foreground` porque a cor do texto vem herdada já resolvida do <body>, que continua claro.
  const panel = panelDark ? 'dark text-foreground' : undefined
  const activeIndex = DEVICE_MODELS.findIndex((d) => d.id === device.id)

  return (
    <div className="relative h-dvh overflow-hidden">
      {/* Fundo do canvas, numa camada própria para seguir o tema do painel: neutral-200 no claro, `muted` no escuro. */}
      <div aria-hidden className={cn('absolute inset-0', panelDark ? 'bg-muted' : 'bg-neutral-200', panel)} />

      <div className="relative size-full">
        <DeviceProvider device={device}>
          <DeviceFrame key={device.id} device={device} zoom={zoom} dark={panelDark} onRoom={setRoom}>
            <AppViewport />
          </DeviceFrame>
        </DeviceProvider>
      </div>

      {/* Tarefas do teste, à esquerda. */}
      {tasksOpen ? (
        <Card className={cn('absolute top-4 left-4 z-10 w-80', panel)}>
          <CardHeader>
            <CardTitle>Tarefas do teste</CardTitle>
            <CardDescription>Faça uma de cada vez, no celular ao lado.</CardDescription>
          </CardHeader>
          {/* Fechar no canto, perto das bordas (12), em botão neutro preenchido (secondary). */}
          <Button
            variant="secondary"
            size="icon-sm"
            aria-label="Fechar tarefas"
            className="absolute top-3 right-3"
            onClick={() => toggleTasks(false)}
          >
            <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
          </Button>
          <CardContent>
            <TasksList />
          </CardContent>
          <CardFooter>
            <RestartButton className="w-full" />
          </CardFooter>
        </Card>
      ) : (
        // Embrulhado para o `dark:` do botão valer (a variante só pega quem está dentro do `.dark`).
        <div className={cn('absolute top-4 left-4 z-10', panel)}>
          <Button variant="outline" onClick={() => toggleTasks(true)}>
            <HugeiconsIcon icon={CheckListIcon} strokeWidth={2} data-icon="inline-start" />
            Tarefas
          </Button>
        </div>
      )}

      {/* Aparelho (abas só com o logo do sistema) e tema, em cima à direita. */}
      <div className={cn('absolute top-4 right-4 z-10 flex items-center gap-4', panel)}>
        {/* Segmentado sem respiro: a aba ativa preenche a altura toda e o fundo dela desliza. As duas abas têm a mesma
            largura (36, quase o quadrado da altura), para os ícones nunca saírem do lugar: só a pílula desliza por baixo.
            Com 36, o ícone inativo fica a ~9 px da pílula e da borda de fora.
            No claro, a ativa é cinza neutral-600 com o ícone branco (no hover também); no escuro, um cinza claro sobre o fundo. */}
        <Tabs value={device.id} onValueChange={(v) => pickDevice(String(v))}>
          <TabsList aria-label="Aparelho" className="relative border bg-background p-0">
            <span
              aria-hidden
              className="absolute inset-y-0 left-0 w-9 rounded-full bg-neutral-600 transition-transform duration-300 ease-out dark:bg-foreground/25"
              style={{ transform: `translateX(${activeIndex * 36}px)` }}
            />
            {DEVICE_MODELS.map((d) => {
              return (
                <TabsTrigger
                  key={d.id}
                  value={d.id}
                  aria-label={d.label}
                  title={d.label}
                  className="z-10 h-full w-9 flex-none px-0 text-muted-foreground transition-colors duration-300 data-active:bg-transparent data-active:text-white hover:data-active:text-white dark:text-foreground/55 dark:hover:data-active:text-foreground dark:data-active:border-transparent dark:data-active:bg-transparent dark:data-active:text-foreground"
                >
                  {/* Ajuste óptico: o robô do Android é largo e baixo (parece menor no mesmo quadrado), então vai a 18;
                      a maçã tem o peso embaixo, então sobe 1 pixel. */}
                  <OsIcon platform={d.platform} className={d.platform === 'android' ? 'size-[18px]' : 'size-4 -translate-y-px'} />
                </TabsTrigger>
              )
            })}
          </TabsList>
        </Tabs>

        <Button
          variant="outline"
          size="icon-lg"
          aria-label={panelDark ? 'Usar painel claro' : 'Usar painel escuro'}
          title={panelDark ? 'Painel claro' : 'Painel escuro'}
          onClick={togglePanelTheme}
        >
          <HugeiconsIcon icon={panelDark ? Sun03Icon : Moon02Icon} strokeWidth={2} />
        </Button>
      </div>

      {/* Zoom, embaixo à direita. */}
      <div
        role="group"
        aria-label="Zoom do celular"
        className={cn('absolute right-4 bottom-4 z-10 flex items-center rounded-4xl border bg-background', panel)}
      >
        <Button variant="ghost" size="icon-lg" aria-label="Diminuir zoom" disabled={i <= 0} onClick={() => pickZoom(ZOOM_STEPS[i - 1])}>
          <HugeiconsIcon icon={MinusSignIcon} strokeWidth={2} />
        </Button>
        <Button variant="ghost" className="w-14 tabular-nums" title="Ajustar à tela" onClick={() => pickZoom(null)}>
          {Math.round(zoom * 100)}%
        </Button>
        <Button variant="ghost" size="icon-lg" aria-label="Aumentar zoom" disabled={i >= ZOOM_STEPS.length - 1} onClick={() => pickZoom(ZOOM_STEPS[i + 1])}>
          <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} />
        </Button>
      </div>
    </div>
  )
}
