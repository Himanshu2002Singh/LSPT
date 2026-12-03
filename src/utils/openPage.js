// The page is drawn after load, so set its title and jump to any #section ourselves.
export function openPage(title) {
  if (title) document.title = `${title} | Laccho Solutions`
  if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView()
}
