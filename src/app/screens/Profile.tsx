import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react'
import {
  ArrowRight01Icon,
  CreditCardIcon,
  HelpCircleIcon,
  Location01Icon,
  Logout03Icon,
  Notification03Icon,
  SquareLock02Icon,
  UserCircleIcon,
} from '@hugeicons/core-free-icons'
import { Badge } from '@/components/ui/badge'
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from '@/components/ui/item'
import { Header, Screen, SectionTitle } from '../components/screen'

/** Resumo do mês da Michelly (fictício). */
const MONTH = [
  { value: '9', label: 'aulas feitas' },
  { value: '3', label: 'semanas seguidas' },
  { value: 'Yoga', label: 'mais frequente' },
]

/** Itens da conta: só para compor a tela, sem ação (fora do escopo do teste). */
const SETTINGS: { icon: IconSvgElement; title: string; description?: string }[] = [
  { icon: UserCircleIcon, title: 'Dados pessoais', description: 'Nome, e-mail e telefone' },
  { icon: CreditCardIcon, title: 'Forma de pagamento', description: 'Cartão final 4821' },
  { icon: Location01Icon, title: 'Unidades favoritas', description: 'Botafogo e Flamengo' },
  { icon: Notification03Icon, title: 'Notificações', description: 'Lembretes 2 h antes da aula' },
  { icon: HelpCircleIcon, title: 'Ajuda' },
  { icon: SquareLock02Icon, title: 'Termos e privacidade' },
]

/**
 * Perfil: fora do escopo do teste (mini-PRD). Conteúdo fictício, mas plausível, só para a aba não ficar vazia:
 * a pessoa, o plano, o resumo do mês e a lista da conta. Nada aqui tem ação.
 */
export function ProfileScreen() {
  return (
    <Screen>
      <Header title="Perfil" />

      <div className="flex items-center gap-4">
        <div className="flex size-16 shrink-0 items-center justify-center rounded-full bg-muted text-xl font-semibold">MC</div>
        <div className="min-w-0">
          <p className="truncate text-lg font-semibold">Michelly Costa</p>
          <p className="truncate text-sm text-muted-foreground">michelly.costa@email.com</p>
          <p className="truncate text-sm text-muted-foreground">Unidade Botafogo · desde 2024</p>
        </div>
      </div>

      <Card size="sm">
        <CardHeader>
          <CardTitle>Plano Mensal</CardTitle>
          <CardDescription>R$ 149,90 · renova em 05/01</CardDescription>
          <CardAction>
            <Badge variant="secondary">Ativo</Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">Aulas coletivas ilimitadas em todas as unidades.</CardContent>
      </Card>

      <section className="flex flex-col gap-3">
        <SectionTitle>Dezembro até agora</SectionTitle>
        <div className="grid grid-cols-3 gap-3">
          {MONTH.map((m) => (
            <div key={m.label} className="flex flex-col items-center justify-center gap-1 rounded-2xl bg-muted p-3 text-center">
              <span className="text-lg font-semibold">{m.value}</span>
              <span className="text-xs text-muted-foreground">{m.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <SectionTitle>Conta</SectionTitle>
        <ItemGroup className="gap-0 divide-y rounded-2xl border">
          {SETTINGS.map((s) => (
            <div key={s.title}>
              <Item size="sm" className="rounded-none">
                <ItemMedia variant="icon" className="translate-y-0! self-center!">
                  <HugeiconsIcon icon={s.icon} strokeWidth={2} />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{s.title}</ItemTitle>
                  {s.description && <ItemDescription>{s.description}</ItemDescription>}
                </ItemContent>
                <ItemActions>
                  <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} className="size-5 text-muted-foreground" />
                </ItemActions>
              </Item>
            </div>
          ))}
        </ItemGroup>
      </section>

      <Item size="sm" className="rounded-2xl border text-destructive">
        <ItemMedia variant="icon">
          <HugeiconsIcon icon={Logout03Icon} strokeWidth={2} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Sair</ItemTitle>
        </ItemContent>
      </Item>

      <p className="text-center text-xs text-muted-foreground">Versão 1.0 (protótipo)</p>
    </Screen>
  )
}
