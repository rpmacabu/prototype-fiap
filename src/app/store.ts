import { useSyncExternalStore } from 'react'
import { CLASSES, TASKS, byTime, type GymClass, type TaskId } from './data'

export type TaskStatus = 'feita' | 'pulada'

/**
 * Estado do protótipo, só na memória: recarregar a página (ou "Recomeçar", no painel de tarefas) volta ao começo.
 * A Michelly começa sem aula reservada, como na tela 01 Início do Figma.
 */
type State = {
  reservations: string[]
  waitlist: string[]
  /** Reserva que está sendo remarcada: a próxima reserva troca esta. */
  rescheduling: string | null
  /** Tarefa do teste na tela (índice em TASKS; igual ao total = todas encerradas). Uma por vez, na ordem fixa. */
  taskIndex: number
  /** A tarefa da vez já começou ("Começar"); antes disso, o painel mostra o texto completo dela. */
  taskStarted: boolean
  /** Como cada tarefa acabou ("Terminei" = feita, "Pular" = pulada), para quem modera. */
  taskStatus: Partial<Record<TaskId, TaskStatus>>
  /** A introdução do teste (primeira tela do card) já foi lida: "Começar o teste" ou "Modo livre". */
  introDone: boolean
  /** Modo livre: a pessoa explora o app à vontade, sem tarefa (escolhido na introdução). Sai pelo "Ir para as tarefas". */
  freeMode: boolean
  /** Muda a cada "Recomeçar", para o app voltar ao início. */
  run: number
}

const initial = (run = 0): State => ({ reservations: [], waitlist: [], rescheduling: null, taskIndex: 0, taskStarted: false, taskStatus: {}, introDone: false, freeMode: false, run })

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
  /**
   * Começa a tarefa da vez a partir do estado inicial dela: assim cada tarefa parte do mesmo ponto para todo mundo,
   * mesmo se a anterior não deu certo. 1 = nada reservado; 2 = yoga de seg 19:30; 3 = yoga de seg 18:30; 4 = yoga de
   * seg 18:30, lista de espera da Spinning de ter 07:00 e Funcional de qua 19:00.
   */
  startTask() {
    const id = TASKS[state.taskIndex]?.id
    if (!id) return
    if (id === 'reservar') set({ reservations: [], waitlist: [] })
    else if (id === 'trocar') set({ reservations: ['yoga-seg-1930'], waitlist: [] })
    else if (id === 'espera') set({ reservations: ['yoga-seg-1830'], waitlist: [] })
    else set({ reservations: ['yoga-seg-1830', 'funcional-qua-1900'], waitlist: ['spinning-ter-0700'] })
    set({ rescheduling: null, taskStarted: true })
  },
  /** Encerra a tarefa da vez ("Terminei" = feita, "Pular" = pulada) e passa para a próxima, ainda sem começar. */
  endTask(status: TaskStatus) {
    const done = TASKS[state.taskIndex]
    if (!done || !state.taskStarted) return
    set({ taskIndex: state.taskIndex + 1, taskStarted: false, taskStatus: { ...state.taskStatus, [done.id]: status } })
  },
  /** Sai da introdução para a tarefa 1 (ainda sem começar). */
  finishIntro() {
    set({ introDone: true })
  },
  /** Da introdução para o modo livre, com o app no estado inicial. */
  enterFreeMode() {
    if (state.taskIndex !== 0 || state.taskStarted) return
    set({ reservations: [], waitlist: [], rescheduling: null, introDone: true, freeMode: true })
  },
  /** Do modo livre para as tarefas: o app volta ao estado inicial e o teste começa da tarefa 1, sem repetir a introdução. */
  exitFreeMode() {
    state = { ...initial(state.run + 1), introDone: true }
    listeners.forEach((l) => l())
  },
  /** Recomeça o teste (próximo participante): reservas, lista de espera e tarefas zeradas. */
  reset() {
    state = initial(state.run + 1)
    listeners.forEach((l) => l())
  },
}

/** Vagas livres agora, contando a reserva da Michelly. */
export const spotsLeft = (g: GymClass, s: State = state) => Math.max(0, g.spots - (s.reservations.includes(g.id) ? 1 : 0))

export const myClasses = (s: State) => CLASSES.filter((g) => s.reservations.includes(g.id)).sort(byTime)

/** Aulas em que a Michelly está na lista de espera. */
export const myWaitlist = (s: State) => CLASSES.filter((g) => s.waitlist.includes(g.id)).sort(byTime)
