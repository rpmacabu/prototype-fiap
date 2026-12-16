import type { TaskId } from '@/app/data'
import { appRoot, findCard, findText, pause, settle, tapEl, waitFor } from './person'

/**
 * Roteiros do Play, um por tarefa: o caminho de quem acerta, no ritmo de uma pessoa. Os elementos são achados pelo
 * texto da tela (e o card, pelos textos dele), nunca pela posição. Faltou algo: o Play para com o aviso.
 */
const tab = (name: string) => () => findText(name, appRoot()?.querySelector('nav') ?? appRoot())
const text = (t: string) => () => findText(t)
/** Botão dentro do card da Agenda que tem estes textos (ex.: o "Cancelar" do Funcional de quarta). */
const inCard = (texts: string[], button: string) => () => {
  const card = findCard(texts, 'section')
  return card ? findText(button, card) : null
}

async function openTab(name: string) {
  await tapEl(tab(name), `a aba ${name}`)
  await settle()
  await pause(500)
}

/** Escolhe o dia na Buscar e espera o carregando dos cards (350 ms) passar. */
async function pickDay(day: string) {
  await tapEl(text(day), `o dia ${day}`)
  await waitFor(() => !document.querySelector('.app-root [aria-busy="true"]'), 2000)
  await pause(600)
}

export const SCRIPTS: Record<TaskId, () => Promise<void>> = {
  // Buscar → Seg 14 → Yoga Flow 19:30 → Reservar aula.
  async reservar() {
    await openTab('Buscar')
    await pickDay('Seg 14')
    await tapEl(() => findCard(['19:30', 'Yoga Flow'], 'button'), 'a aula de Yoga Flow das 19:30')
    await settle()
    await pause(900)
    await tapEl(text('Reservar aula'), 'o botão Reservar aula')
    await settle()
  },
  // Agenda → Remarcar no yoga das 19:30 → 18:30 → Trocar para este horário (volta para a agenda, com o aviso).
  async trocar() {
    await openTab('Agenda')
    await tapEl(inCard(['Yoga Flow', '19:30'], 'Remarcar'), 'o Remarcar do yoga das 19:30')
    await settle()
    await waitFor(() => !document.querySelector('.app-root [aria-busy="true"]'), 2000)
    await pause(700)
    await tapEl(() => findCard(['18:30', 'Yoga Flow'], 'button'), 'a aula de Yoga Flow das 18:30')
    await settle()
    await pause(900)
    await tapEl(text('Trocar para este horário'), 'o botão Trocar para este horário')
    await settle()
  },
  // Buscar → Ter 15 → Spinning 07:00 → Entrar na lista de espera.
  async espera() {
    await openTab('Buscar')
    await pickDay('Ter 15')
    await tapEl(() => findCard(['07:00', 'Spinning'], 'button'), 'a aula de Spinning das 07:00')
    await settle()
    await pause(900)
    await tapEl(text('Entrar na lista de espera'), 'o botão Entrar na lista de espera')
    await pause(400)
  },
  // Agenda → Cancelar no card do Funcional de quarta → Cancelar aula (na folha).
  async desmarcar() {
    await openTab('Agenda')
    await tapEl(inCard(['Qua 16/12', 'Funcional'], 'Cancelar'), 'o Cancelar do Funcional de quarta')
    // A folha sobe (uns 0,5 s).
    await waitFor(() => document.querySelector('.app-root [data-slot="drawer-content"]'), 2000)
    await pause(900)
    await tapEl(text('Cancelar aula'), 'o botão Cancelar aula')
    await pause(400)
  },
}
