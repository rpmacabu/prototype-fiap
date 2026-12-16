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
  painel (escuro por padrão); embaixo à direita, o zoom (100 a 150%). À esquerda, o card com as tarefas do teste
  (dá para arrastar pelo puxador ao lado do título).
- **Celular** (até 640 px): o app na tela inteira, sem moldura nem elementos do sistema (o teclado é o do aparelho).
  O card das tarefas fica aberto entre uma tarefa e outra; durante a
  tarefa ele some e volta com um toque de dois dedos na tela (como no espelhamento do Figma).
- **Introdução**: a primeira tela do card apresenta o teste, com "Começar o teste" (vai para a tarefa 1) e "Modo livre"
  (libera o app para explorar sem tarefa; "Ir para as tarefas" leva para a tarefa 1 com o app zerado).

Para forçar uma versão: `?modo=celular` ou `?modo=desktop` no endereço.

## Tarefas do teste

São 4, uma por vez e na ordem (`TASKS` em `src/app/data.ts`): a pessoa lê, toca em **Começar** (o app vai para o
ponto de partida da tarefa) e, no fim, em **Terminei** ou **Pular** (os dois pedem confirmação). Fora de uma tarefa, a
tela do celular fica bloqueada. **Recomeçar** (no canto do card, e no fim do teste) zera tudo para o próximo
participante.

**Exercício "Uma tela a menos"** (tarefa 2, remarcar): trocar o horário no detalhe ("Trocar para este horário") não
abre mais a Reserva confirmada; volta para a aba Próximas da agenda, de onde a pessoa saiu para remarcar, com o aviso
"Aula remarcada" (com Desfazer) e o selo "Remarcada" no card. Antes: Início → Agenda → Buscar → Detalhe →
Reserva confirmada (5 telas); agora: Início → Agenda → Buscar → Detalhe → de volta à Agenda (4 telas). Reservar uma aula
nova continua abrindo a Reserva confirmada.

**Auto mode** (para apresentar): **Shift+D** liga e desliga (ou `?demo=1` no endereço). Depois do Começar, o **Play**
faz a tarefa sozinho, com o dedo simulado (`src/shell/autoplay/`), e o Pular não pede confirmação. Só no desktop.

## Onde mexer

- Telas: `src/app/screens/` (Início, Buscar, Detalhe + lotada + remarcar/cancelar, Reserva confirmada, Lista de espera confirmada, Agenda + cancelar + aula remarcada, Perfil).
- Dados das aulas e tarefas do teste: `src/app/data.ts`. Estado (reservas, lista de espera): `src/app/store.ts`.
- Moldura, aparelhos e teclado (copiados do demo-hub/app-vendas): `src/shell/DeviceFrame.tsx`, `src/core/device.tsx`,
  `src/app/system/`.
- Trocar o preset: `npx shadcn@latest apply --preset <código>`.

## Publicar no GitHub Pages

O workflow `.github/workflows/deploy.yml` faz o build e publica em **https://rpmacabu.github.io/prototype-fiap/** (o
`base` do Vite e o `basename` do router já estão em `/prototype-fiap/`).

1. **Repositório público ou GitHub Pro**: o Pages em repositório privado só existe nos planos pagos. No plano Free,
   deixe o repositório público (Settings > General > Danger Zone > Change visibility). O site publicado fica público na
   internet de qualquer jeito.
2. Settings > Pages > Build and deployment > **Source: GitHub Actions**.
3. Faça o merge na `main` (o workflow roda a cada push nela) ou rode à mão em Actions > **Deploy** > Run workflow.
4. Abra **https://rpmacabu.github.io/prototype-fiap/**. Para apresentar com o Auto mode:
   **https://rpmacabu.github.io/prototype-fiap/?demo=1**.

Para conferir antes, do jeito que vai ficar no Pages: `npm run build` e `npm run preview` (serve em `/prototype-fiap/`).
