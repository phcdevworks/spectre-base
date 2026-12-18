import { registerIconSet } from '@phcdevworks/spectre-components'

// The full Lucide set is far larger than the rest of the bundle, so it ships
// as its own chunk and is fetched only once a page actually renders sp-icon.
const lucideSelector = 'sp-icon:not([set]), sp-icon[set=""], sp-icon[set="lucide"]'

let loading: Promise<void> | undefined

function loadLucide(): Promise<void> {
  loading ??= import('@phcdevworks/spectre-ui/icons').then((icons) => {
    registerIconSet(icons)
  })
  return loading
}

export function registerSpectreIcons(root: ParentNode = document): void {
  if (root.querySelector(lucideSelector)) {
    void loadLucide()
    return
  }

  const observer = new MutationObserver(() => {
    if (root.querySelector(lucideSelector)) {
      observer.disconnect()
      void loadLucide()
    }
  })
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['set'],
  })
}
