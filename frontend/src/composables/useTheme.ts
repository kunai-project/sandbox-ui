import { ref, watch } from 'vue'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'theme'

function initialTheme(): Theme {
  const saved = localStorage.getItem(STORAGE_KEY)
  // dark unless the user picked light with the toggle
  return saved === 'light' ? 'light' : 'dark'
}

// one shared state for the whole app
const theme = ref<Theme>(initialTheme())

function apply(value: Theme) {
  document.documentElement.dataset.theme = value
  document.documentElement.style.colorScheme = value
}

apply(theme.value)
watch(theme, (value) => {
  apply(value)
  localStorage.setItem(STORAGE_KEY, value)
})

/** Dark / light theme, kept in localStorage; set on <html data-theme="…">. */
export function useTheme() {
  function toggle() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }
  return { theme, toggle }
}
