// Shared by the management console and standalone scenario previews.
const themeKey = 'persona.theme'
function applyTheme(value) {
  document.documentElement.dataset.theme = value === 'light' ? 'light' : 'dark'
}
try {
  applyTheme(localStorage.getItem(themeKey))
} catch {
  applyTheme('dark')
}
window.addEventListener('storage', (event) => {
  if (event.key === themeKey) applyTheme(event.newValue)
})
document.addEventListener('click', (event) => {
  if (!event.target.closest('[data-toggle-theme]')) return
  const value = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
  applyTheme(value)
  try {
    localStorage.setItem(themeKey, value)
  } catch {
    /* session only */
  }
})
