import { useNavigate } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { ArrowRight01Icon } from '@hugeicons/core-free-icons'
import { Badge } from '@/components/ui/badge'
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '@/components/ui/item'
import type { GymClass } from '../data'
import { spotsLeft, useStore } from '../store'

/**
 * Horário e duração da aula numa caixa quadrada de 64, centralizados (card da busca, Início e Agenda). Raio 10
 * (rounded-lg): concêntrico com o card (raio 18 = 10 + os 8 de padding em volta da caixa).
 */
export function TimeBox({ start, minutes }: { start: string; minutes: number }) {
  return (
    <div className="flex size-16 flex-col items-center justify-center rounded-lg bg-muted text-center">
      <span className="text-lg font-medium tabular-nums">{start}</span>
      <span className="text-xs text-muted-foreground">{minutes} min</span>
    </div>
  )
}

/** Card de aula (componente local do Figma): horário e duração, nome, sala e professor, vagas ou "Lotada". */
export function ClassCard({ gymClass: g }: { gymClass: GymClass }) {
  const navigate = useNavigate()
  const state = useStore()
  const left = spotsLeft(g, state)
  const mine = state.reservations.includes(g.id)
  return (
    // Tudo se orienta pela caixa do horário: 8 de padding em volta dela (em cima, embaixo e à esquerda, para os cantos
    // ficarem concêntricos com o card), 12 até o texto e 12 à direita, no chevron. O selo vai ao lado do nome, então o
    // texto tem duas linhas, na altura da caixa.
    <Item variant="outline" render={<button type="button" onClick={() => navigate(`/aula/${g.id}`)} />} className="gap-3 p-2 pr-3 text-left">
      {/* O padrão do Item sobe a mídia para o topo quando há descrição; aqui ela fica no meio, com o texto. */}
      <ItemMedia className="translate-y-0! self-center!">
        <TimeBox start={g.start} minutes={g.minutes} />
      </ItemMedia>
      <ItemContent className="min-w-0 gap-1">
        <div className="flex items-center gap-2">
          <ItemTitle className="min-w-0 truncate">{g.name}</ItemTitle>
          {mine ? (
            <Badge>Reservada</Badge>
          ) : left > 0 ? (
            <Badge variant="secondary">{left === 1 ? '1 vaga' : `${left} vagas`}</Badge>
          ) : (
            <Badge variant="destructive">Lotada</Badge>
          )}
        </div>
        <ItemDescription className="line-clamp-1">
          {g.room} · Prof. {g.teacher}
        </ItemDescription>
      </ItemContent>
      <ItemActions>
        <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} className="size-5 text-muted-foreground" />
      </ItemActions>
    </Item>
  )
}
