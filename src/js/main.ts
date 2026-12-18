import '../styles/main.css'
import { defineSpectreComponents } from '@phcdevworks/spectre-components'
import { registerSpectreIcons } from './icons'

defineSpectreComponents()
registerSpectreIcons()

if (import.meta.hot) {
  import.meta.hot.accept()
}
