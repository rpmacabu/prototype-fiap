/**
 * Favicon do tema do painel: no escuro, a caixa branca com o halter escuro (`public/favicon-dark.svg`, o padrão do
 * index.html); no claro, o inverso (`favicon-light.svg`). BASE_URL para funcionar no dev e no GitHub Pages.
 */
export function setFavicon(dark: boolean) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
  if (!link) {
    link = document.createElement('link')
    link.rel = 'icon'
    link.type = 'image/svg+xml'
    document.head.appendChild(link)
  }
  link.href = `${import.meta.env.BASE_URL}favicon-${dark ? 'dark' : 'light'}.svg`
}
