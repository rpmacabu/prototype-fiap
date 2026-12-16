import { useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { dayOf, type GymClass } from '../data'
import { store } from '../store'
import { setSearchFilters } from '../screens/Search'

/** Remarcar uma reserva: marca qual está sendo trocada e abre a Buscar já no dia e na aula dela. Usado na agenda e no detalhe. */
export function useReschedule() {
  const navigate = useNavigate()
  return (g: GymClass) => {
    store.startReschedule(g.id)
    setSearchFilters({ query: g.name.split(' ')[0], day: g.day, period: null })
    navigate('/buscar', { state: { transition: 'none' } })
  }
}

/** 05b Confirmar cancelamento (bottom sheet). Usado na agenda e no detalhe da aula reservada. */
export function CancelDrawer({
  gymClass,
  open,
  onOpenChange,
  onConfirm,
}: {
  gymClass: GymClass | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onConfirm: () => void
}) {
  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        {gymClass && (
          <>
            <DrawerHeader className="text-left">
              <DrawerTitle className="text-lg">
                Cancelar {gymClass.name} {dayOf(gymClass.day).of}?
              </DrawerTitle>
              <DrawerDescription className="text-pretty">
                {dayOf(gymClass.day).label.replace(/^(Hoje|Amanhã), /, '')} às {gymClass.start}. A vaga volta para a turma na hora e outra pessoa pode
                reservar. Se mudar de ideia, só dá para reservar de novo se ainda houver vaga.
              </DrawerDescription>
            </DrawerHeader>
            <DrawerFooter className="gap-3 pt-6 pb-[max(1rem,var(--safe-bottom))]">
              <Button size="lg" variant="destructive" onClick={onConfirm}>
                Cancelar aula
              </Button>
              <DrawerClose render={<Button size="lg" variant="outline" />}>Manter reserva</DrawerClose>
            </DrawerFooter>
          </>
        )}
      </DrawerContent>
    </Drawer>
  )
}
