import { useState } from 'react'
import { useNavigate } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, CheckmarkCircle02Icon } from '@hugeicons/core-free-icons'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Item, ItemActions, ItemContent, ItemDescription, ItemFooter, ItemMedia, ItemTitle } from '@/components/ui/item'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { TimeBox } from '../components/class-card'
import { Header, Screen } from '../components/screen'
import { byTime, dayOf, type GymClass } from '../data'
import { myClasses, myWaitlist, store, useStore } from '../store'
import { setSearchFilters } from './Search'

/** Aulas já feitas na semana (Início: seg e qua). */
const PAST = [
  { id: 'p1', when: 'Qua 09/12', start: '18:00', minutes: 45, name: 'Funcional', detail: 'Sala 1 · Prof. Bruno Reis' },
  { id: 'p2', when: 'Seg 07/12', start: '19:30', minutes: 60, name: 'Yoga Flow', detail: 'Sala 2 · Prof. Ana Lima' },
]

/** Abas da agenda. */
const TABS = [
  { value: 'proximas', label: 'Próximas' },
  { value: 'anteriores', label: 'Anteriores' },
]

/** Data do card na agenda: "Amanhã · sáb 12/12", "Seg 14/12". */
const dayTitle = (g: GymClass) => dayOf(g.day).short

/** 05 Minha agenda, 05b Confirmar cancelamento (bottom sheet) e 05c Aula cancelada. */
export function AgendaScreen() {
  const navigate = useNavigate()
  const state = useStore()
  const mine = myClasses(state)
  // Próximas: as reservas e as listas de espera, por data.
  const upcoming = [...mine.map((g) => ({ g, waiting: false })), ...myWaitlist(state).map((g) => ({ g, waiting: true }))].sort((a, b) =>
    byTime(a.g, b.g),
  )
  const [toCancel, setToCancel] = useState<GymClass | null>(null)
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('proximas')
  const [canceled, setCanceled] = useState<GymClass | null>(null)

  const reschedule = (g: GymClass) => {
    store.startReschedule(g.id)
    setSearchFilters({ query: g.name.split(' ')[0], day: g.day, period: null })
    navigate('/buscar', { state: { transition: 'none' } })
  }

  const askCancel = (g: GymClass) => {
    setToCancel(g)
    setOpen(true)
  }

  const confirmCancel = () => {
    if (!toCancel) return
    store.cancel(toCancel.id)
    setCanceled(toCancel)
    setOpen(false)
  }

  return (
    <Screen>
      <Header title="Minha agenda" />

      <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
        <TabsList className="relative w-full p-0.5">
          {/* Fundo da aba ativa: metade da barra (menos os 2 de respiro), desliza até ela (0,3 s), como as abas do painel. */}
          <span
            aria-hidden
            className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-background shadow-sm transition-transform duration-300 ease-out"
            style={{ transform: tab === 'anteriores' ? 'translateX(100%)' : 'translateX(0)' }}
          />
          {TABS.map((t) => (
            <TabsTrigger key={t.value} value={t.value} className="z-10 data-active:bg-transparent data-active:shadow-none">
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="proximas" className="flex flex-col gap-6 pt-4">
          {canceled && (
            <Alert>
              <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={2} />
              <AlertTitle>Aula cancelada</AlertTitle>
              <AlertDescription>
                Sua vaga na {canceled.name} {dayOf(canceled.day).of} às {canceled.start} voltou para a turma. Não houve custo.
              </AlertDescription>
            </Alert>
          )}

          {upcoming.length ? (
            upcoming.map(({ g, waiting }) =>
              waiting ? (
                // Lista de espera: sem Remarcar/Cancelar; tocar abre o detalhe (onde dá para sair da lista).
                <section key={g.id} className="flex flex-col gap-2">
                  <h2 className="text-sm font-medium text-muted-foreground">{dayTitle(g)}</h2>
                  <Item variant="outline" className="cursor-pointer gap-3 p-2 pr-3" render={<button type="button" onClick={() => navigate(`/aula/${g.id}`)} />}>
                    <ItemMedia className="translate-y-0! self-center!">
                      <TimeBox start={g.start} minutes={g.minutes} />
                    </ItemMedia>
                    <ItemContent className="text-left">
                      <ItemTitle>{g.name}</ItemTitle>
                      <ItemDescription>Você é a {(g.waitlist ?? 0) + 1}ª da fila</ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Badge variant="outline">Lista de espera</Badge>
                    </ItemActions>
                  </Item>
                </section>
              ) : (
              <section key={g.id} className="flex flex-col gap-2">
                <h2 className="text-sm font-medium text-muted-foreground">{dayTitle(g)}</h2>
                <Item variant="outline" className="gap-3 p-2 pr-3">
                  <ItemMedia className="translate-y-0! self-center!">
                    <TimeBox start={g.start} minutes={g.minutes} />
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>{g.name}</ItemTitle>
                    <ItemDescription>
                      {g.room} · Prof. {g.teacher}
                    </ItemDescription>
                  </ItemContent>
                  <ItemActions>
                    <Badge variant="secondary">Reservada</Badge>
                  </ItemActions>
                  <ItemFooter>
                    <ItemActions className="grid w-full grid-cols-2">
                      <Button variant="outline" onClick={() => reschedule(g)}>
                        Remarcar
                      </Button>
                      <Button variant="outline" onClick={() => askCancel(g)}>
                        Cancelar
                      </Button>
                    </ItemActions>
                  </ItemFooter>
                </Item>
              </section>
              ),
            )
          ) : (
            <Empty className="border">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <HugeiconsIcon icon={Calendar03Icon} strokeWidth={2} />
                </EmptyMedia>
                <EmptyTitle>Sua agenda está vazia</EmptyTitle>
                <EmptyDescription>As aulas que você reservar aparecem aqui.</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button className="w-full" size="lg" onClick={() => navigate('/buscar', { state: { transition: 'none' } })}>
                  Buscar aula
                </Button>
              </EmptyContent>
            </Empty>
          )}
        </TabsContent>

        <TabsContent value="anteriores" className="flex flex-col gap-6 pt-4">
          {PAST.map((p) => (
            <section key={p.id} className="flex flex-col gap-2">
              <h2 className="text-sm font-medium text-muted-foreground">{p.when}</h2>
              <Item variant="outline" className="gap-3 p-2 pr-3">
                <ItemMedia className="translate-y-0! self-center!">
                  <TimeBox start={p.start} minutes={p.minutes} />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{p.name}</ItemTitle>
                  <ItemDescription>{p.detail}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Badge variant="outline">Feita</Badge>
                </ItemActions>
              </Item>
            </section>
          ))}
        </TabsContent>
      </Tabs>

      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent>
          {toCancel && (
            <>
              <DrawerHeader className="text-left">
                <DrawerTitle className="text-lg">
                  Cancelar {toCancel.name} {dayOf(toCancel.day).of}?
                </DrawerTitle>
                <DrawerDescription className="text-pretty">
                  {dayOf(toCancel.day).label.replace(/^(Hoje|Amanhã), /, '')} às {toCancel.start}. A vaga volta para a turma na hora e outra pessoa pode reservar. Se mudar de ideia, só dá para reservar de novo se ainda houver vaga.
                </DrawerDescription>
              </DrawerHeader>
              <DrawerFooter className="gap-3 pt-6 pb-[max(1rem,var(--safe-bottom))]">
                <Button size="lg" variant="destructive" onClick={confirmCancel}>
                  Cancelar aula
                </Button>
                <DrawerClose render={<Button size="lg" variant="outline" />}>Manter reserva</DrawerClose>
              </DrawerFooter>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </Screen>
  )
}
