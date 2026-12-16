import { useState, type ReactNode } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { CancelDrawer, useReschedule } from '../components/booking-actions'
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import { Activity01Icon, Alert02Icon, Clock01Icon, Location01Icon, UserGroupIcon } from '@hugeicons/core-free-icons'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Header, Screen } from '../components/screen'
import { BEFORE_YOU_GO, dayOf, findClass, type GymClass } from '../data'
import { spotsLeft, store, useStore } from '../store'

export function InfoRow({ icon, children }: { icon: IconSvgElement; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <HugeiconsIcon icon={icon} strokeWidth={2} className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
      <span>{children}</span>
    </li>
  )
}

export const when = (g: GymClass) => `${dayOf(g.day).label} · ${g.start} às ${g.end}`

/**
 * 03 Detalhe da aula e 03b (turma lotou, com lista de espera). Aula já reservada: Remarcar e Cancelar aqui também (no
 * teste, quem abria a aula reservada procurava esses botões nela antes de ir para a agenda).
 */
export function ClassDetailScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const state = useStore()
  const g = findClass(id)
  const reschedule = useReschedule()
  const [cancelOpen, setCancelOpen] = useState(false)
  if (!g) return <Navigate to="/buscar" replace />

  const left = spotsLeft(g, state)
  const mine = state.reservations.includes(g.id)
  const full = g.spots === 0
  const waiting = state.waitlist.includes(g.id)
  const rescheduling = state.rescheduling ? findClass(state.rescheduling) : undefined

  // Remarcando (tarefa 2), a troca não abre a Reserva confirmada: volta para a Próximas da agenda, com o aviso "Aula
  // remarcada" (e o Desfazer) e a aula nova marcada no card. Exercício "Uma tela a menos": a agenda já está no caminho
  // (é de lá que a pessoa remarca), então a tela de confirmação sai.
  const reserve = () => {
    const replaced = store.reserve(g.id)
    if (replaced) navigate('/agenda', { state: { rescheduled: { id: g.id, replaced } } })
    else navigate(`/reserva/${g.id}`, { state: { replaced } })
  }

  // Entrou na lista: abre a confirmação (posição na fila e o que vem depois), como a reserva.
  const joinWaitlist = () => {
    store.joinWaitlist(g.id)
    navigate(`/espera/${g.id}`)
  }

  // Cancelou daqui: vai para a agenda, que mostra o aviso "Aula cancelada".
  const confirmCancel = () => {
    store.cancel(g.id)
    setCancelOpen(false)
    navigate('/agenda', { state: { transition: 'none', canceled: g.id } })
  }

  return (
    <Screen>
      <Header title="Detalhe da aula" back />

      {/* Foto da sala (placeholder, como no Figma). */}
      <div className="flex h-36 flex-col items-center justify-center gap-2 rounded-2xl bg-muted text-sm text-muted-foreground">
        <HugeiconsIcon icon={Activity01Icon} strokeWidth={2} className="size-8" />
        Foto da {g.room}
      </div>

      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-2xl font-semibold tracking-tight">{g.name}</h2>
        <p className="text-muted-foreground">Prof. {g.teacher} · Unidade Botafogo</p>
      </div>

      {full && (
        <Alert variant="destructive">
          <HugeiconsIcon icon={Alert02Icon} strokeWidth={2} />
          <AlertTitle>A turma lotou</AlertTitle>
          <AlertDescription>
            As {g.capacity} vagas da {g.name} já foram reservadas. Entre na lista de espera e avisamos se abrir uma vaga, ou veja outros horários.
          </AlertDescription>
        </Alert>
      )}

      <ul className="flex flex-col gap-3">
        <InfoRow icon={Clock01Icon}>{when(g)}</InfoRow>
        <InfoRow icon={UserGroupIcon}>
          {full
            ? `0 de ${g.capacity} vagas · ${(g.waitlist ?? 0) + (waiting ? 1 : 0)} pessoas na lista de espera`
            : `${left} de ${g.capacity} vagas livres`}
        </InfoRow>
        <InfoRow icon={Activity01Icon}>{g.intensity}</InfoRow>
        <InfoRow icon={Location01Icon}>
          {g.room}, {g.floor}
        </InfoRow>
      </ul>

      {!full && (
        <Card size="sm">
          <CardHeader>
            <CardTitle>Antes de ir</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">{BEFORE_YOU_GO}</CardContent>
        </Card>
      )}

      <div className="mt-auto flex flex-col gap-3">
        {mine ? (
          <>
            <p className="text-center text-sm text-muted-foreground">Você já reservou esta aula.</p>
            <div className="grid grid-cols-2 gap-3">
              <Button size="lg" variant="outline" onClick={() => reschedule(g)}>
                Remarcar
              </Button>
              <Button size="lg" variant="outline" onClick={() => setCancelOpen(true)}>
                Cancelar
              </Button>
            </div>
            <Button size="lg" variant="ghost" onClick={() => navigate('/agenda', { state: { transition: 'none' } })}>
              Ver minha agenda
            </Button>
          </>
        ) : full ? (
          <>
            {waiting ? (
              <>
                <p className="text-center text-sm text-muted-foreground">Você está na lista de espera ({(g.waitlist ?? 0) + 1}ª da fila).</p>
                <Button size="lg" variant="secondary" onClick={() => store.leaveWaitlist(g.id)}>
                  Sair da lista de espera
                </Button>
              </>
            ) : (
              <Button size="lg" onClick={joinWaitlist}>
                Entrar na lista de espera
              </Button>
            )}
            <Button size="lg" variant="outline" onClick={() => navigate(-1)}>
              Ver outros horários
            </Button>
          </>
        ) : (
          <>
            {rescheduling && (
              <p className="text-center text-sm text-muted-foreground">
                Remarcando {rescheduling.name} {dayOf(rescheduling.day).of} às {rescheduling.start}
              </p>
            )}
            <Button size="lg" onClick={reserve}>
              {rescheduling ? 'Trocar para este horário' : 'Reservar aula'}
            </Button>
          </>
        )}
      </div>

      <CancelDrawer gymClass={g} open={cancelOpen} onOpenChange={setCancelOpen} onConfirm={confirmCancel} />
    </Screen>
  )
}
