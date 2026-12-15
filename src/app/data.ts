/**
 * Dados do protótipo (fictícios, com textos reais). "Hoje" é sexta-feira, 11/12/2026; as tarefas do teste são na
 * segunda, 14/12 (a data do Figma). Domingo a academia não tem aulas.
 * Período: manhã até 12h, tarde de 12h às 18h, noite a partir das 18h.
 */
export type DayId = 'hoje' | 'amanha' | 'seg' | 'ter' | 'qua'
export type Period = 'manha' | 'tarde' | 'noite'

/**
 * `of`: o dia numa frase ("Cancelar Yoga Flow de segunda?"). `search: false`: não vira filtro na Buscar (a quarta só
 * existe para a aula que a Michelly já tem na tarefa 4; e com 5 dias os filtros não cabem numa linha).
 */
export const DAYS: { id: DayId; chip: string; label: string; short: string; of: string; search?: false }[] = [
  { id: 'hoje', chip: 'Hoje', label: 'Hoje, sex 11/12', short: 'Hoje · sex 11/12', of: 'de hoje' },
  { id: 'amanha', chip: 'Amanhã', label: 'Amanhã, sáb 12/12', short: 'Amanhã · sáb 12/12', of: 'de amanhã' },
  { id: 'seg', chip: 'Seg 14', label: 'Seg 14/12', short: 'Seg 14/12', of: 'de segunda' },
  { id: 'ter', chip: 'Ter 15', label: 'Ter 15/12', short: 'Ter 15/12', of: 'de terça' },
  { id: 'qua', chip: 'Qua 16', label: 'Qua 16/12', short: 'Qua 16/12', of: 'de quarta', search: false },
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
  // Hoje, sex 11/12 (agora são 9:41)
  c({ id: 'pilates-hoje-1000', name: 'Pilates Solo', day: 'hoje', start: '10:00', end: '10:50', minutes: 50, room: 'Sala 3', floor: '1º andar', teacher: 'Carla Nunes', capacity: 15, spots: 0, waitlist: 2, intensity: 'Intensidade leve · todos os níveis' }),
  c({ id: 'musculacao-hoje-1200', name: 'Musculação guiada', day: 'hoje', start: '12:00', end: '12:50', minutes: 50, room: 'Sala 1', floor: 'térreo', teacher: 'Marcos Prado', capacity: 12, spots: 5, intensity: 'Intensidade moderada · iniciante a intermediário' }),
  c({ id: 'alongamento-hoje-1700', name: 'Alongamento', day: 'hoje', start: '17:00', end: '17:30', minutes: 30, room: 'Sala 4', floor: '2º andar', teacher: 'Davi Souza', capacity: 20, spots: 11, intensity: 'Intensidade leve · todos os níveis' }),
  c({ id: 'funcional-hoje-1800', name: 'Funcional', day: 'hoje', start: '18:00', end: '18:45', minutes: 45, room: 'Sala 1', floor: 'térreo', teacher: 'Bruno Reis', capacity: 20, spots: 6, intensity: 'Intensidade alta · todos os níveis' }),
  c({ id: 'hiit-hoje-1900', name: 'HIIT', day: 'hoje', start: '19:00', end: '19:30', minutes: 30, room: 'Sala 1', floor: 'térreo', teacher: 'Bruno Reis', capacity: 16, spots: 3, intensity: 'Intensidade alta · nível intermediário' }),
  c({ id: 'spinning-hoje-2000', name: 'Spinning', day: 'hoje', start: '20:00', end: '20:45', minutes: 45, room: 'Sala 5', floor: '1º andar', teacher: 'Lia Moraes', capacity: 24, spots: 8, intensity: 'Intensidade alta · nível intermediário' }),
  c({ id: 'zumba-hoje-2030', name: 'Zumba', day: 'hoje', start: '20:30', end: '21:20', minutes: 50, room: 'Sala 4', floor: '2º andar', teacher: 'Juliana Rocha', capacity: 25, spots: 0, waitlist: 4, intensity: 'Intensidade moderada · todos os níveis' }),
  // Amanhã, sáb 12/12 (fim de semana: só de manhã)
  c({ id: 'funcional-amanha-0800', name: 'Funcional', day: 'amanha', start: '08:00', end: '08:45', minutes: 45, room: 'Sala 1', floor: 'térreo', teacher: 'Bruno Reis', capacity: 20, spots: 9, intensity: 'Intensidade alta · todos os níveis' }),
  c({ id: 'yoga-amanha-0900', name: 'Yoga Flow', day: 'amanha', start: '09:00', end: '10:00', minutes: 60, room: 'Sala 2', floor: '2º andar', teacher: 'Ana Lima', capacity: 20, spots: 5, intensity: 'Intensidade moderada · todos os níveis' }),
  c({ id: 'spinning-amanha-1000', name: 'Spinning', day: 'amanha', start: '10:00', end: '10:45', minutes: 45, room: 'Sala 5', floor: '1º andar', teacher: 'Lia Moraes', capacity: 24, spots: 0, waitlist: 1, intensity: 'Intensidade alta · nível intermediário' }),
  c({ id: 'zumba-amanha-1100', name: 'Zumba', day: 'amanha', start: '11:00', end: '11:50', minutes: 50, room: 'Sala 4', floor: '2º andar', teacher: 'Juliana Rocha', capacity: 25, spots: 14, intensity: 'Intensidade moderada · todos os níveis' }),
  c({ id: 'alongamento-amanha-1200', name: 'Alongamento', day: 'amanha', start: '12:00', end: '12:30', minutes: 30, room: 'Sala 4', floor: '2º andar', teacher: 'Davi Souza', capacity: 20, spots: 10, intensity: 'Intensidade leve · todos os níveis' }),
  // Seg 14/12, o dia das tarefas do teste. À noite (18h–21h), o único yoga é este: 18:30, 19:30 e a Restaurativa lotada.
  c({ id: 'yoga-seg-0700', name: 'Yoga Flow', day: 'seg', start: '07:00', end: '08:00', minutes: 60, room: 'Sala 2', floor: '2º andar', teacher: 'Ana Lima', capacity: 20, spots: 9, intensity: 'Intensidade moderada · todos os níveis' }),
  c({ id: 'pilates-seg-0800', name: 'Pilates Solo', day: 'seg', start: '08:00', end: '08:50', minutes: 50, room: 'Sala 3', floor: '1º andar', teacher: 'Carla Nunes', capacity: 15, spots: 0, waitlist: 1, intensity: 'Intensidade leve · todos os níveis' }),
  c({ id: 'funcional-seg-1230', name: 'Funcional', day: 'seg', start: '12:30', end: '13:15', minutes: 45, room: 'Sala 1', floor: 'térreo', teacher: 'Bruno Reis', capacity: 20, spots: 11, intensity: 'Intensidade alta · todos os níveis' }),
  c({ id: 'musculacao-seg-1700', name: 'Musculação guiada', day: 'seg', start: '17:00', end: '17:50', minutes: 50, room: 'Sala 1', floor: 'térreo', teacher: 'Marcos Prado', capacity: 12, spots: 4, intensity: 'Intensidade moderada · iniciante a intermediário' }),
  c({ id: 'yoga-seg-1830', name: 'Yoga Flow', day: 'seg', start: '18:30', end: '19:30', minutes: 60, room: 'Sala 2', floor: '2º andar', teacher: 'Ana Lima', capacity: 20, spots: 7, intensity: 'Intensidade moderada · todos os níveis' }),
  c({ id: 'spinning-seg-1900', name: 'Spinning', day: 'seg', start: '19:00', end: '19:45', minutes: 45, room: 'Sala 5', floor: '1º andar', teacher: 'Lia Moraes', capacity: 24, spots: 5, intensity: 'Intensidade alta · nível intermediário' }),
  c({ id: 'yoga-seg-1930', name: 'Yoga Flow', day: 'seg', start: '19:30', end: '20:30', minutes: 60, room: 'Sala 2', floor: '2º andar', teacher: 'Ana Lima', capacity: 20, spots: 4, intensity: 'Intensidade moderada · todos os níveis' }),
  c({ id: 'yoga-seg-2030', name: 'Yoga Restaurativa', day: 'seg', start: '20:30', end: '21:15', minutes: 45, room: 'Sala 4', floor: '2º andar', teacher: 'Davi Souza', capacity: 20, spots: 0, waitlist: 3, intensity: 'Intensidade leve · ideal para relaxar' }),
  // Ter 15/12. Cedo (tarefa 3): a Spinning (bike) das 07:00 lotada, com outras opções com vaga no mesmo horário.
  c({ id: 'funcional-ter-0630', name: 'Funcional', day: 'ter', start: '06:30', end: '07:15', minutes: 45, room: 'Sala 4', floor: '2º andar', teacher: 'Bruno Reis', capacity: 20, spots: 7, intensity: 'Intensidade alta · todos os níveis' }),
  c({ id: 'spinning-ter-0700', name: 'Spinning', day: 'ter', start: '07:00', end: '07:45', minutes: 45, room: 'Sala 5', floor: '1º andar', teacher: 'Lia Moraes', capacity: 24, spots: 0, waitlist: 4, intensity: 'Intensidade alta · nível intermediário' }),
  c({ id: 'musculacao-ter-0700', name: 'Musculação guiada', day: 'ter', start: '07:00', end: '07:50', minutes: 50, room: 'Sala 1', floor: 'térreo', teacher: 'Marcos Prado', capacity: 12, spots: 5, intensity: 'Intensidade moderada · iniciante a intermediário' }),
  c({ id: 'pilates-ter-0800', name: 'Pilates Solo', day: 'ter', start: '08:00', end: '08:50', minutes: 50, room: 'Sala 3', floor: '1º andar', teacher: 'Carla Nunes', capacity: 15, spots: 4, intensity: 'Intensidade leve · todos os níveis' }),
  c({ id: 'alongamento-ter-1215', name: 'Alongamento', day: 'ter', start: '12:15', end: '12:45', minutes: 30, room: 'Sala 4', floor: '2º andar', teacher: 'Davi Souza', capacity: 20, spots: 13, intensity: 'Intensidade leve · todos os níveis' }),
  c({ id: 'funcional-ter-1800', name: 'Funcional', day: 'ter', start: '18:00', end: '18:45', minutes: 45, room: 'Sala 1', floor: 'térreo', teacher: 'Bruno Reis', capacity: 20, spots: 8, intensity: 'Intensidade alta · todos os níveis' }),
  c({ id: 'yoga-ter-1930', name: 'Yoga Flow', day: 'ter', start: '19:30', end: '20:30', minutes: 60, room: 'Sala 2', floor: '2º andar', teacher: 'Ana Lima', capacity: 20, spots: 12, intensity: 'Intensidade moderada · todos os níveis' }),
  c({ id: 'zumba-ter-2000', name: 'Zumba', day: 'ter', start: '20:00', end: '20:50', minutes: 50, room: 'Sala 4', floor: '2º andar', teacher: 'Juliana Rocha', capacity: 25, spots: 2, intensity: 'Intensidade moderada · todos os níveis' }),
  // Qua 16/12: só a aula que a Michelly já tem reservada na tarefa 4 (fora da Buscar).
  c({ id: 'funcional-qua-1900', name: 'Funcional', day: 'qua', start: '19:00', end: '19:45', minutes: 45, room: 'Sala 1', floor: 'térreo', teacher: 'Bruno Reis', capacity: 20, spots: 10, intensity: 'Intensidade alta · todos os níveis' }),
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
 * Tarefas do teste de usabilidade, uma por vez (painel de tarefas). Cenário curto + pedido no imperativo, sem palavras da
 * tela (reservar, remarcar, cancelar) para não dar a dica do caminho. O fim é o botão "Terminei" do painel.
 * Critério de sucesso (para quem modera): 1 = Yoga Flow seg 14/12 19:30 reservada; 2 = 18:30 reservada e 19:30
 * liberada; 3 = na lista de espera da Spinning de ter 15/12 07:00 (lotada); 4 = Funcional de qua 16/12 19:00 cancelado,
 * com o yoga mantido. Ordem do PDF: começa simples; o caso de borda (turma lotada) fica mais para o fim.
 */
export const TASKS = [
  {
    id: 'reservar',
    title: 'Yoga depois do trabalho',
    scenario: 'Na segunda-feira você sai do trabalho às 19h e quer fazer yoga antes de ir para casa, onde precisa chegar até às 21h.',
    ask: 'Garanta seu lugar numa aula que caiba nesse horário.',
  },
  {
    id: 'trocar',
    title: 'Sair mais cedo',
    scenario: 'O plano mudou: na segunda você vai sair do trabalho às 18h e quer ir direto para a aula de yoga.',
    ask: 'Mude sua aula para o novo horário, sem perder seu lugar.',
  },
  {
    id: 'espera',
    title: 'Bike antes do trabalho',
    scenario: 'Na terça, o único horário livre que você tem é às 7h, antes do trabalho, e você quer fazer bike.',
    ask: 'Faça o possível para conseguir um lugar nessa aula.',
  },
  {
    id: 'desmarcar',
    title: 'Imprevisto',
    scenario: 'Surgiu um imprevisto e você não vai conseguir ir à academia na quarta.',
    ask: 'Avise a academia pelo app que você não vai à aula de funcional.',
  },
] as const

export type TaskId = (typeof TASKS)[number]['id']
