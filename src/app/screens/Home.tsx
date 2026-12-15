import { useNavigate } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Clock01Icon, Notification03Icon, Search01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { ClassCard } from '../components/class-card'
import { Screen, SectionTitle } from '../components/screen'
import { CLASSES, dayOf } from '../data'
import { myClasses, useStore } from '../store'

/** Semana da Michelly: 2 de 3 treinos (seg e qua feitos), hoje é sexta. */
const WEEK = [
  { day: 'Seg', done: true },
  { day: 'Ter', done: false },
  { day: 'Qua', done: true },
  { day: 'Qui', done: false },
  { day: 'Sex', done: false, today: true },
  { day: 'Sáb', done: false },
  { day: 'Dom', done: false },
]
/** Meta da semana (treinos) e quantos já foram feitos. */
const GOAL = 3
const DONE = WEEK.filter((d) => d.done).length
const TODAY = WEEK.findIndex((d) => d.today)

/**
 * 01 Início: saudação, busca, resumo da semana, próximas aulas (vazia, uma ou carrossel com várias; "Ver agenda" ao lado
 * do título) e aulas com vaga hoje.
 */
export function HomeScreen() {
  const navigate = useNavigate()
  const state = useStore()
  const mine = myClasses(state)
  const today = CLASSES.filter((g) => g.day === 'hoje' && g.spots > 0)

  return (
    <Screen>
      <header className="flex items-center justify-between gap-2">
        <div>
          <p className="text-sm text-muted-foreground">Sexta-feira, 11 de dezembro</p>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">Olá, Michelly</h1>
        </div>
        <Button variant="ghost" size="icon-lg" aria-label="Notificações">
          <HugeiconsIcon icon={Notification03Icon} strokeWidth={2} className="size-6" />
        </Button>
      </header>

      {/* A busca da Início leva para a aba Buscar, sem animar (como trocar de aba): o campo fica no mesmo lugar e só ganha
          o foco. */}
      <InputGroup size="lg" onClick={() => navigate('/buscar', { state: { focus: true, transition: 'none' } })} className="cursor-pointer">
        <InputGroupAddon>
          <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
        </InputGroupAddon>
        <InputGroupInput readOnly placeholder="Qual aula você quer fazer?" className="cursor-pointer" tabIndex={-1} />
      </InputGroup>

      {/* Meta em cima (barra de segmentos e quanto falta), dias embaixo: feito = check no círculo cheio, hoje = rótulo
          "Hoje" com contorno forte, dias que ainda vão chegar = contorno tracejado. Nada aqui é tocável. */}
      <Card size="sm">
        <CardHeader>
          <CardTitle>Sua semana</CardTitle>
          <CardAction className="text-sm text-muted-foreground">
            {DONE >= GOAL ? 'Meta da semana feita' : `Falta${GOAL - DONE > 1 ? 'm' : ''} ${GOAL - DONE} ${GOAL - DONE > 1 ? 'treinos' : 'treino'}`}
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div
            role="progressbar"
            aria-label="Treinos da semana"
            aria-valuemin={0}
            aria-valuemax={GOAL}
            aria-valuenow={DONE}
            aria-valuetext={`${DONE} de ${GOAL} treinos`}
            className="flex gap-1.5"
          >
            {Array.from({ length: GOAL }, (_, i) => (
              <span key={i} className={cn('h-1.5 flex-1 rounded-full', i < DONE ? 'bg-primary' : 'bg-muted')} />
            ))}
          </div>
          <ol className="flex justify-between">
            {WEEK.map((d, i) => {
              const future = i > TODAY
              return (
                <li
                  key={d.day}
                  className={cn(
                    'flex flex-col items-center gap-1 text-xs text-muted-foreground',
                    d.today && 'font-medium text-foreground',
                  )}
                >
                  {d.today ? 'Hoje' : d.day}
                  <span
                    aria-label={d.done ? 'Treino feito' : d.today ? 'Hoje, sem treino ainda' : future ? 'Ainda não chegou' : 'Sem treino'}
                    className={cn(
                      'flex size-7 items-center justify-center rounded-full border',
                      d.done && 'border-primary bg-primary text-primary-foreground',
                      d.today && !d.done && 'border-2 border-foreground',
                      future && 'border-dashed border-muted-foreground/40',
                    )}
                  >
                    {d.done && <HugeiconsIcon icon={Tick02Icon} strokeWidth={2.5} className="size-4" />}
                  </span>
                </li>
              )
            })}
          </ol>
        </CardContent>
      </Card>

      <section className="flex flex-col gap-3">
        <SectionTitle
          action={
            mine.length > 0 && (
              <Button variant="link" size="sm" className="px-0" onClick={() => navigate('/agenda', { state: { transition: 'none' } })}>
                Ver agenda
              </Button>
            )
          }
        >
          {mine.length > 1 ? 'Próximas aulas' : 'Próxima aula'}
        </SectionTitle>
        {mine.length > 0 ? (
          // Mais de uma: carrossel na horizontal, vazando até a borda da tela, com o próximo card aparecendo na ponta.
          // Cards com o raio dos outros de aula (2xl), em fundo cinza (muted) para dar ênfase, sem borda nem sombra.
          <div
            className={cn(
              'flex gap-3',
              mine.length > 1 && '-mx-6 snap-x snap-mandatory scroll-px-6 overflow-x-auto px-6',
            )}
          >
            {mine.map((g) => (
              <Card
                key={g.id}
                size="sm"
                className={cn('cursor-pointer rounded-2xl bg-muted text-left shadow-none ring-0', mine.length > 1 ? 'w-[85%] shrink-0 snap-start' : 'w-full')}
                onClick={() => navigate(`/aula/${g.id}`)}
              >
                <CardHeader>
                  <CardTitle>{g.name}</CardTitle>
                  <CardDescription className="flex items-center gap-1.5">
                    <HugeiconsIcon icon={Clock01Icon} strokeWidth={2} className="size-4" />
                    {dayOf(g.day).label} · {g.start}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : (
          <Empty className="border bg-muted/30 p-6">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <HugeiconsIcon icon={Calendar03Icon} strokeWidth={2} />
              </EmptyMedia>
              <EmptyTitle>Você ainda não tem aula reservada</EmptyTitle>
              <EmptyDescription>Escolha uma aula que caiba na sua semana e reserve em poucos toques.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button className="w-full" size="lg" onClick={() => navigate('/buscar', { state: { transition: 'none' } })}>
                Reservar aula
              </Button>
            </EmptyContent>
          </Empty>
        )}
      </section>

      <section className="flex flex-col gap-3">
        <SectionTitle
          action={
            <Button variant="link" size="sm" className="px-0" onClick={() => navigate('/buscar', { state: { transition: 'none' } })}>
              Ver todas
            </Button>
          }
        >
          Com vaga ainda hoje
        </SectionTitle>
        <div className="flex flex-col gap-3">
          {today.map((g) => (
            <ClassCard key={g.id} gymClass={g} />
          ))}
        </div>
      </section>
    </Screen>
  )
}
