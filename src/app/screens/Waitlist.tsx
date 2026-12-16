import { useEffect } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router'
import { toast } from 'sonner'
import { showToast } from '../components/toast'
import { HugeiconsIcon } from '@hugeicons/react'
import { Clock01Icon, HourglassIcon, Location01Icon, UserGroupIcon } from '@hugeicons/core-free-icons'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Screen } from '../components/screen'
import { dayOf, findClass } from '../data'
import { store } from '../store'
import { InfoRow, when } from './ClassDetail'

/** O que acontece depois de entrar na lista (o teste mostrou que faltava: retorno, prazo e lembrete). */
const NEXT_STEPS = [
  { title: 'Abriu vaga, avisamos na hora', text: 'Você recebe uma notificação assim que alguém cancelar.' },
  { title: 'Você tem 30 min para confirmar', text: 'Depois disso, a vaga passa para a próxima pessoa da fila.' },
  { title: 'Sem vaga, avisamos também', text: 'Se não abrir vaga até 2 h antes da aula, você sai da lista sem custo.' },
]

/** 03c Lista de espera confirmada: posição na fila, o que vem depois e o aviso com Desfazer (como a 04 Reserva confirmada). */
export function WaitlistScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const g = findClass(id)

  useEffect(() => {
    if (!g) return
    showToast('Você entrou na lista de espera', {
      id: 'lista',
      duration: 6000,
      action: {
        label: 'Desfazer',
        onClick: () => {
          store.leaveWaitlist(g.id)
          navigate(-1)
        },
      },
    })
    return () => {
      toast.dismiss('lista')
    }
  }, [g, navigate])

  if (!g) return <Navigate to="/" replace />
  const position = (g.waitlist ?? 0) + 1

  return (
    <Screen>
      <div className="flex flex-col items-center gap-3 pt-10 text-center">
        <HugeiconsIcon icon={HourglassIcon} strokeWidth={1.5} className="size-12 text-primary" />
        <h1 className="font-heading text-2xl font-semibold tracking-tight">Você está na lista de espera</h1>
        <p className="text-pretty text-muted-foreground">
          Você é a {position}ª da fila da {g.name} {dayOf(g.day).of} às {g.start}. Ainda não é uma reserva: a vaga só fica sua quando você confirmar.
        </p>
      </div>

      <Card size="sm">
        <CardHeader>
          <CardTitle>{g.name}</CardTitle>
          <CardAction>
            <Badge variant="outline">{position}ª da fila</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-3">
            <InfoRow icon={Clock01Icon}>{when(g)}</InfoRow>
            <InfoRow icon={Location01Icon}>
              {g.room}, {g.floor} · Unidade Botafogo
            </InfoRow>
            <InfoRow icon={UserGroupIcon}>
              Prof. {g.teacher} · turma cheia ({g.capacity} vagas)
            </InfoRow>
          </ul>
        </CardContent>
      </Card>

      <section className="flex flex-col gap-3">
        <h2 className="font-heading font-medium">E agora?</h2>
        <ol className="flex flex-col gap-3">
          {NEXT_STEPS.map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium">{i + 1}</span>
              <div className="flex flex-col gap-0.5">
                <span className="text-sm font-medium">{s.title}</span>
                <span className="text-sm text-muted-foreground">{s.text}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-auto flex flex-col gap-3">
        <Button size="lg" onClick={() => navigate('/agenda', { state: { transition: 'none' } })}>
          Ver minha agenda
        </Button>
        <Button size="lg" variant="ghost" onClick={() => navigate('/', { state: { transition: 'none' } })}>
          Voltar ao início
        </Button>
      </div>
    </Screen>
  )
}
