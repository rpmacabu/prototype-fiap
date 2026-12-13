import { useEffect } from 'react'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router'
import { toast } from 'sonner'
import { showToast } from '../components/toast'
import { HugeiconsIcon } from '@hugeicons/react'
import { CheckmarkCircle02Icon, Clock01Icon, InformationCircleIcon, Location01Icon, UserGroupIcon } from '@hugeicons/core-free-icons'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Screen } from '../components/screen'
import { findClass } from '../data'
import { spotsLeft, store, useStore } from '../store'
import { InfoRow, when } from './ClassDetail'

/** 04 Reserva confirmada: resumo, aviso de check-in e o aviso "Reserva feita" com Desfazer. */
export function ConfirmedScreen() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const state = useStore()
  const g = findClass(id)
  const replaced = (location.state as { replaced?: string | null } | null)?.replaced ?? null
  const old = replaced ? findClass(replaced) : undefined

  // O aviso com Desfazer aparece ao chegar (id fixo: o StrictMode roda o efeito duas vezes).
  useEffect(() => {
    if (!g) return
    showToast(old ? 'Aula remarcada' : 'Reserva feita', {
      id: 'reserva',
      duration: 6000,
      action: {
        label: 'Desfazer',
        onClick: () => {
          store.undo(g.id, replaced)
          navigate(-1)
        },
      },
    })
    // O Desfazer só vale nesta tela: saindo dela, o aviso some.
    return () => {
      toast.dismiss('reserva')
    }
  }, [g, old, replaced, navigate])

  if (!g) return <Navigate to="/" replace />
  const left = spotsLeft(g, state)

  return (
    <Screen>
      <div className="flex flex-col items-center gap-3 pt-10 text-center">
        <HugeiconsIcon icon={CheckmarkCircle02Icon} strokeWidth={1.5} className="size-12 text-primary" />
        <h1 className="font-heading text-2xl font-semibold tracking-tight">{old ? 'Aula remarcada!' : 'Aula reservada!'}</h1>
        <p className="text-muted-foreground">
          {old ? `Trocamos sua ${old.name} das ${old.start}. ` : ''}Sua vaga está garantida. Enviamos um lembrete 2 h antes.
        </p>
      </div>

      <Card size="sm">
        <CardHeader>
          <CardTitle>{g.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="flex flex-col gap-3">
            <InfoRow icon={Clock01Icon}>{when(g)}</InfoRow>
            <InfoRow icon={Location01Icon}>
              {g.room}, {g.floor} · Unidade Botafogo
            </InfoRow>
            <InfoRow icon={UserGroupIcon}>
              Prof. {g.teacher} · {left === 1 ? '1 vaga restante' : `${left} vagas restantes`}
            </InfoRow>
          </ul>
        </CardContent>
      </Card>

      <Alert>
        <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={2} />
        <AlertDescription>Ao chegar, faça o check-in pelo app até 10 min antes do início.</AlertDescription>
      </Alert>

      <div className="mt-auto flex flex-col gap-2">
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
