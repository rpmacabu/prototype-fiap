# Protótipo da academia (FIAP · Prototipação)

Área logada de academia (persona Michelly Costa), refeita em React a partir da página "03. Protótipo" do Figma.
Componentes do shadcn com o preset `b1VlJAwK` (estilo base-luma, ícones Hugeicons).

## Rodar

```bash
npm install
npm run dev
```

Abra o endereço que o Vite mostrar. Para testar no celular, abra o endereço "Network" (mesma rede Wi-Fi).

## Duas versões

- **Desktop** (tela com mais de 640 px): o celular na moldura, com barra de status, indicador de gestos e teclado
  simulado. Em cima à direita, troca o aparelho (abas com o logo: iPhone 18 Pro ou Galaxy S25 Onyx Black) e o tema do
  painel (escuro por padrão); embaixo à direita, o zoom (100 a 150%). À esquerda, o
  card com as tarefas do teste e o "Recomeçar teste".
- **Celular** (até 640 px): o app na tela inteira, sem moldura nem elementos do sistema (o teclado é o do aparelho).
  As tarefas abrem no botão flutuante, acima da tab bar.

Para forçar uma versão: `?modo=celular` ou `?modo=desktop` no endereço.

## Onde mexer

- Telas: `src/app/screens/` (Início, Buscar, Detalhe + lotada, Reserva confirmada, Agenda + cancelar, Perfil).
- Dados das aulas e tarefas do teste: `src/app/data.ts`. Estado (reservas, lista de espera): `src/app/store.ts`.
- Moldura, aparelhos e teclado (copiados do demo-hub/app-vendas): `src/shell/DeviceFrame.tsx`, `src/core/device.tsx`,
  `src/app/system/`.
- Trocar o preset: `npx shadcn@latest apply --preset <código>`.
