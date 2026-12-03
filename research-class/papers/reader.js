const toc = document.querySelector('.tools details')
document.addEventListener('click', (event) => {
  if (event.target.closest('nav a') || !toc.contains(event.target)) toc.open = false
  const imageButton = event.target.closest('.zoom')
  if (!imageButton) return
  const dialog = document.getElementById('zoom-dialog')
  const image = dialog.querySelector('img')
  image.src = imageButton.dataset.src
  image.alt = imageButton.querySelector('img').alt
  if (typeof dialog.showModal === 'function') dialog.showModal()
  else window.open(image.src, '_blank', 'noopener')
})
document.getElementById('zoom-dialog').addEventListener('click', (event) => {
  if (event.target.tagName === 'DIALOG') event.target.close()
})

function alignReadingFocus() {
  if (location.hash === '#reading-focus') {
    requestAnimationFrame(() => document.getElementById('reading-focus')?.scrollIntoView({block:'start', behavior:'instant'}))
  }
}
window.addEventListener('load', () => {
  if (document.fonts) document.fonts.ready.then(alignReadingFocus)
  else alignReadingFocus()
})
window.addEventListener('hashchange', alignReadingFocus)
