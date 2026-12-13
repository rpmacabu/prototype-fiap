import { useSyncExternalStore } from 'react'
import { CLASSES, byTime, type GymClass } from './data'

/**
 * Estado do protótipo, só na memória: recarregar a página (ou "Recomeçar", no painel de tarefas) volta ao começo.
 * A Michelly começa sem aula reservada, como na tela 01 Início do Figma.
 */
type State = {
  reservations: string[]
  waitlist: string[]
  /** Reserva que está sendo remarcada: a próxima reserva troca esta. */
  rescheduling: string | null
  /** Tarefas do teste marcadas como feitas (painel de tarefas). */
  tasksDone: string[]
  /** Muda a cada "Recomeçar", para o app voltar ao início. */
  run: number
}

const initial = (run = 0): State => ({ reservations: [], waitlist: [], rescheduling: null, tasksDone: [], run })

let state = initial()
const listeners = new Set<() => void>()
const set = (patch: Partial<State>) => {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => listeners.delete(l)
}

export const useStore = () => useSyncExternalStore(subscribe, () => state)

export const store = {
  get: () => state,
  /** Reserva a aula. Remarcando, troca a reserva antiga pela nova e devolve a antiga. */
  reserve(id: string): string | null {
    const replaced = state.rescheduling
    const reservations = state.reservations.filter((r) => r !== id && r !== replaced)
    set({ reservations: [...reservations, id], rescheduling: null })
    return replaced
  },
  /** Desfaz a reserva recém-feita (aviso "Desfazer"); remarcando, devolve a antiga. */
  undo(id: string, replaced: string | null) {
    const reservations = state.reservations.filter((r) => r !== id)
    set({ reservations: replaced ? [...reservations, replaced] : reservations })
  },
  cancel(id: string) {
    set({ reservations: state.reservations.filter((r) => r !== id) })
  },
  joinWaitlist(id: string) {
    if (!state.waitlist.includes(id)) set({ waitlist: [...state.waitlist, id] })
  },
  leaveWaitlist(id: string) {
    set({ waitlist: state.waitlist.filter((w) => w !== id) })
  },
  startReschedule(id: string | null) {
    set({ rescheduling: id })
  },
  toggleTask(id: string) {
    const done = state.tasksDone.includes(id)
    set({ tasksDone: done ? state.tasksDone.filter((t) => t !== id) : [...state.tasksDone, id] })
  },
  /** Recomeça o teste: reservas, lista de espera e tarefas zeradas. */
  reset() {
    state = initial(state.run + 1)
    listeners.forEach((l) => l())
  },
}

/** Vagas livres agora, contando a reserva da Michelly. */
export const spotsLeft = (g: GymClass, s: State = state) => Math.max(0, g.spots - (s.reservations.includes(g.id) ? 1 : 0))

export const myClasses = (s: State) => CLASSES.filter((g) => s.reservations.includes(g.id)).sort(byTime)
