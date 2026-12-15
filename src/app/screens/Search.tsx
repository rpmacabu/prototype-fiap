import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { useLocation } from 'react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { Cancel01Icon, Search01Icon } from '@hugeicons/core-free-icons'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group'
import { Skeleton } from '@/components/ui/skeleton'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useTextKeyboard } from '../system/keyboard'
import { ClassCard } from '../components/class-card'
import { Header, Screen } from '../components/screen'
import { CLASSES, DAYS, PERIODS, byTime, dayOf, normalize, periodOf, type DayId, type Period } from '../data'

/** Filtros da busca. Ficam guardados enquanto a pessoa abre uma aula e volta. */
type Filters = { query: string; day: DayId; period: Period | null }
const DEFAULT_FILTERS: Filters = { query: '', day: 'hoje', period: null }
let filters = DEFAULT_FILTERS
const listeners = new Set<() => void>()
export function setSearchFilters(patch: Partial<Filters>) {
  filters = { ...filters, ...patch }
  listeners.forEach((l) => l())
}
export const resetSearchFilters = () => setSearchFilters(DEFAULT_FILTERS)
const useFilters = () =>
  useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => filters,
  )

/** Dias a mais na linha "Quando", sem aulas (só para a grade parecer de verdade; sem domingo). */
const MORE_DAYS = ['Qua 16', 'Qui 17', 'Sex 18', 'Sáb 19', 'Seg 21']

/** Tempo dos cards em cinza ao trocar um filtro (estado "carregando" do mini-PRD). */
const LOADING_MS = 350

/** 02 Buscar aula: busca, filtros de dia e período e a lista de aulas. */
export function SearchScreen() {
  const { query, day, period } = useFilters()
  const location = useLocation()
  const keys = useTextKeyboard()
  const input = useRef<HTMLInputElement>(null)

  // Veio da busca da Início: o campo já abre focado (e, no desktop, o teclado simulado sobe quando a tela para).
  // Foca no próximo ciclo: o teclado, ao ver a troca de tela, fecha o que estava aberto, e isso rodava depois do foco
  // daqui, fechando o teclado deste campo também. `preventScroll`: sem ele o navegador rolava a tela de lado para mostrar
  // o campo e a tela dava um tranco.
  useEffect(() => {
    if (!(location.state as { focus?: boolean } | null)?.focus) return
    const t = window.setTimeout(() => input.current?.focus({ preventScroll: true }), 0)
    return () => window.clearTimeout(t)
  }, [location.state])

  const [loading, setLoading] = useState(false)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setLoading(true)
    const t = window.setTimeout(() => setLoading(false), LOADING_MS)
    return () => window.clearTimeout(t)
  }, [day, period])

  const q = normalize(query)
  const results = CLASSES.filter((g) => g.day === day && (!period || periodOf(g.start) === period) && (!q || normalize(g.name).includes(q))).sort(byTime)

  const what = q ? `de ${query.trim()}` : ''
  const when = period ? PERIODS.find((p) => p.id === period)!.phrase : ''
  const summary = `${dayOf(day).label} · ${results.length === 1 ? '1 aula' : `${results.length} aulas`} ${what} ${when}`.replace(/\s+/g, ' ').trim()

  return (
    <Screen>
      <Header title="Buscar aula" />

      <InputGroup size="lg">
        <InputGroupAddon>
          <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
        </InputGroupAddon>
        <InputGroupInput
          ref={input}
          type="text"
          enterKeyHint="search"
          placeholder="Qual aula você quer fazer?"
          value={query}
          onChange={(e) => setSearchFilters({ query: e.target.value })}
          {...keys.props}
        />
        {query && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton size="icon-xs" aria-label="Limpar busca" onClick={() => setSearchFilters({ query: '' })}>
              <HugeiconsIcon icon={Cancel01Icon} strokeWidth={2} />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>

      <div className="flex flex-col gap-3">
        <span className="text-sm font-medium text-muted-foreground">Quando</span>
        {/* Os dias rolam na horizontal (arrastando, sem barra), começando em Hoje; o último fica cortado na borda para
            mostrar que tem mais. Os dias depois de Ter 15 são só para a grade parecer de verdade: tocar não faz nada. */}
        <div className="-mx-6 overflow-x-auto px-6 [scrollbar-width:none]">
          <ToggleGroup
            variant="outline"
            size="sm"
            className="w-max"
            value={[day]}
            onValueChange={(v) => v[0] && !v[0].startsWith('mais-') && setSearchFilters({ day: v[0] as DayId })}
          >
            {DAYS.filter((d) => d.search !== false).map((d) => (
              <ToggleGroupItem key={d.id} value={d.id}>
                {d.chip}
              </ToggleGroupItem>
            ))}
            {MORE_DAYS.map((chip) => (
              <ToggleGroupItem key={chip} value={`mais-${chip}`}>
                {chip}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
        <span className="text-sm font-medium text-muted-foreground">Período</span>
        <ToggleGroup variant="outline" size="sm" value={period ? [period] : []} onValueChange={(v) => setSearchFilters({ period: (v[0] as Period) ?? null })}>
          {PERIODS.map((p) => (
            <ToggleGroupItem key={p.id} value={p.id}>
              {p.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <section className="flex flex-col gap-3" aria-busy={loading}>
        {loading ? (
          <>
            <Skeleton className="h-5 w-2/3" />
            {[0, 1, 2].map((i) => (
              <Skeleton key={i} className="h-24 w-full rounded-2xl" />
            ))}
          </>
        ) : results.length ? (
          <>
            <p className="text-sm font-medium text-muted-foreground">{summary}</p>
            {results.map((g) => (
              <ClassCard key={g.id} gymClass={g} />
            ))}
          </>
        ) : (
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <HugeiconsIcon icon={Search01Icon} strokeWidth={2} />
              </EmptyMedia>
              <EmptyTitle>Nenhuma aula nesse horário</EmptyTitle>
              <EmptyDescription>Tente outro dia ou outro período.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </section>
    </Screen>
  )
}
