/**
 * Dados do protótipo (fictícios, com textos reais). "Hoje" é domingo, 13/12, como no Figma.
 * Período: manhã até 12h, tarde de 12h às 18h, noite a partir das 18h.
 */
export type DayId = 'hoje' | 'amanha' | 'ter' | 'qua'
export type Period = 'manha' | 'tarde' | 'noite'

export const DAYS: { id: DayId; chip: string; label: string; short: string }[] = [
  { id: 'hoje', chip: 'Hoje', label: 'Hoje, dom 13/12', short: 'Hoje · dom 13/12' },
  { id: 'amanha', chip: 'Amanhã', label: 'Amanhã, seg 14/12', short: 'Amanhã · seg 14/12' },
  { id: 'ter', chip: 'Ter 15', label: 'Ter 15/12', short: 'Ter 15/12' },
  { id: 'qua', chip: 'Qua 16', label: 'Qua 16/12', short: 'Qua 16/12' },
]

export const PERIODS: { id: Period; label: string; phrase: string }[] = [
  { id: 'manha', label: 'Manhã', phrase: 'de manhã' },
  { id: 'tarde', label: 'Tarde', phrase: 'à tarde' },
  { id: 'noite', label: 'Noite', phrase: 'à noite' },
]

export type GymClass = {
  id: string
  name: string
  day: DayId
  start: string
  end: string
  minutes: number
  room: string
  floor: string
  teacher: string
  capacity: number
  /** Vagas livres antes da reserva da Michelly. 0 = lotada. */
  spots: number
  waitlist?: number
  intensity: string
}

const c = (g: GymClass) => g

export const CLASSES: GymClass[] = [
  // Hoje, dom 13/12
  c({ id: 'pilates-hoje-0900', name: 'Pilates Solo', day: 'hoje', start: '09:00', end: '09:50', minutes: 50, room: 'Sala 3', floor: '1º andar', teacher: 'Carla Nunes', capacity: 15, spots: 0, waitlist: 2, intensity: 'Intensidade leve · todos os níveis' }),
  c({ id: 'funcional-hoje-1800', name: 'Funcional', day: 'hoje', start: '18:00', end: '18:45', minutes: 45, room: 'Sala 1', floor: 'térreo', teacher: 'Bruno Reis', capacity: 20, spots: 6, intensity: 'Intensidade alta · todos os níveis' }),
  c({ id: 'spinning-hoje-2000', name: 'Spinning', day: 'hoje', start: '20:00', end: '20:45', minutes: 45, room: 'Sala 5', floor: '1º andar', teacher: 'Lia Moraes', capacity: 24, spots: 3, intensity: 'Intensidade alta · nível intermediário' }),
  // Amanhã, seg 14/12
  c({ id: 'yoga-amanha-0700', name: 'Yoga Flow', day: 'amanha', start: '07:00', end: '08:00', minutes: 60, room: 'Sala 2', floor: '2º andar', teacher: 'Ana Lima', capacity: 20, spots: 9, intensity: 'Intensidade moderada · todos os níveis' }),
  c({ id: 'funcional-amanha-1230', name: 'Funcional', day: 'amanha', start: '12:30', end: '13:15', minutes: 45, room: 'Sala 1', floor: 'térreo', teacher: 'Bruno Reis', capacity: 20, spots: 11, intensity: 'Intensidade alta · todos os níveis' }),
  c({ id: 'yoga-amanha-1830', name: 'Yoga Flow', day: 'amanha', start: '18:30', end: '19:30', minutes: 60, room: 'Sala 2', floor: '2º andar', teacher: 'Ana Lima', capacity: 20, spots: 7, intensity: 'Intensidade moderada · todos os níveis' }),
  c({ id: 'yoga-amanha-1930', name: 'Yoga Flow', day: 'amanha', start: '19:30', end: '20:30', minutes: 60, room: 'Sala 2', floor: '2º andar', teacher: 'Ana Lima', capacity: 20, spots: 4, intensity: 'Intensidade moderada · todos os níveis' }),
  c({ id: 'yoga-amanha-2030', name: 'Yoga Restaurativa', day: 'amanha', start: '20:30', end: '21:15', minutes: 45, room: 'Sala 4', floor: '2º andar', teacher: 'Davi Souza', capacity: 20, spots: 0, waitlist: 3, intensity: 'Intensidade leve · ideal para relaxar' }),
  c({ id: 'spinning-amanha-1900', name: 'Spinning', day: 'amanha', start: '19:00', end: '19:45', minutes: 45, room: 'Sala 5', floor: '1º andar', teacher: 'Lia Moraes', capacity: 24, spots: 5, intensity: 'Intensidade alta · nível intermediário' }),
  // Ter 15/12
  c({ id: 'pilates-ter-0800', name: 'Pilates Solo', day: 'ter', start: '08:00', end: '08:50', minutes: 50, room: 'Sala 3', floor: '1º andar', teacher: 'Carla Nunes', capacity: 15, spots: 4, intensity: 'Intensidade leve · todos os níveis' }),
  c({ id: 'yoga-ter-1930', name: 'Yoga Flow', day: 'ter', start: '19:30', end: '20:30', minutes: 60, room: 'Sala 2', floor: '2º andar', teacher: 'Ana Lima', capacity: 20, spots: 12, intensity: 'Intensidade moderada · todos os níveis' }),
  // Qua 16/12
  c({ id: 'funcional-qua-1800', name: 'Funcional', day: 'qua', start: '18:00', end: '18:45', minutes: 45, room: 'Sala 1', floor: 'térreo', teacher: 'Bruno Reis', capacity: 20, spots: 8, intensity: 'Intensidade alta · todos os níveis' }),
  c({ id: 'yoga-qua-2000', name: 'Yoga Restaurativa', day: 'qua', start: '20:00', end: '20:45', minutes: 45, room: 'Sala 4', floor: '2º andar', teacher: 'Davi Souza', capacity: 20, spots: 6, intensity: 'Intensidade leve · ideal para relaxar' }),
]

export const findClass = (id: string | undefined) => CLASSES.find((g) => g.id === id)
export const dayOf = (id: DayId) => DAYS.find((d) => d.id === id)!

export function periodOf(start: string): Period {
  const h = Number(start.slice(0, 2))
  return h < 12 ? 'manha' : h < 18 ? 'tarde' : 'noite'
}

/** Ordem no tempo: dia e depois horário. */
export const byTime = (a: GymClass, b: GymClass) =>
  DAYS.findIndex((d) => d.id === a.day) - DAYS.findIndex((d) => d.id === b.day) || a.start.localeCompare(b.start)

/** Busca sem acento e sem diferença de maiúsculas. */
export const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()

export const BEFORE_YOU_GO =
  'Leve toalha e garrafa de água. A academia empresta o tapete. Você pode cancelar sem custo até 2 h antes da aula.'

/**
 * Tarefas do teste de usabilidade (roteiro-teste.md, v2), lidas uma por vez para a pessoa. Os títulos não usam
 * palavras da tela (reservar, remarcar, cancelar), para não dar a dica do caminho.
 */
export const TASKS = [
  {
    id: 'reservar',
    title: 'Yoga amanhã',
    text: 'Imagine que você treina nesta academia. Amanhã você sai do trabalho às 19h e quer fazer yoga antes de ir para casa, chegando em casa até as 21h. Use o app para garantir seu lugar numa aula. Me avise quando terminar.',
  },
  {
    id: 'trocar',
    title: 'Sair mais cedo',
    text: 'Mudou o plano: amanhã você vai conseguir sair do trabalho às 18h e quer ir direto para o yoga. Mude sua aula para combinar com esse novo horário, sem correr o risco de ficar sem lugar. Me avise quando terminar.',
  },
  {
    id: 'lotada',
    title: 'Aula mais calma',
    text: 'Você quer experimentar a Yoga Restaurativa, uma aula mais calma, amanhã à noite, além da aula que você já tem. Tente conseguir um lugar nela. Me avise quando decidir o que fazer.',
  },
  {
    id: 'desmarcar',
    title: 'Imprevisto',
    text: 'Surgiu um imprevisto e você não vai mais poder ir à academia amanhã. Use o app para resolver isso com a sua aula de yoga. Me avise quando terminar.',
  },
]
