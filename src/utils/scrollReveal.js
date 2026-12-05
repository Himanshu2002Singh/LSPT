// Smooth bottom-up reveal animation that triggers across sections and visuals
// every time they enter the viewport while scrolling on any page.
export function initScrollReveal() {
  const selector = [
    '.loans-head',
    '.loans img',
    '.loan-cta',
    '#how h2',
    '.steps li',
    '#papers h2',
    '#papers .wrap > p',
    '.doc',
    '.count',
    '.ask',
    '#questions h2',
    '.faq details',
    '.callback .wrap > div',
    '.callback form',
    '.about-hero .wrap',
    '.founder-box',
    '.founder-copy',
    '.section-head',
    '.value-card',
    '.thought',
    '.purpose-card',
    '.menu .wrap > div',
    '.menu li',
    '.details section img',
    '.details section > div',
    '.reach .wrap > div',
    '.map',
    '.place > div',
  ].join(', ')

  const targets = [...document.querySelectorAll(selector)]
  if (!targets.length) return () => { }

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  if (reduced || typeof IntersectionObserver === 'undefined') return () => { }

    targets.forEach((el, idx) => {
      el.classList.add('reveal-up')
      el.style.setProperty('--reveal-delay', `${(idx % 3) * 60}ms`)
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight * 0.94 && rect.bottom > 0) {
        requestAnimationFrame(() => el.classList.add('is-visible'))
      }
    })

          const observer = new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (!entry.isIntersecting) {
                  // Reset only when completely out of view so re-scrolling replays cleanly.
                  entry.target.classList.remove('is-visible')
                } else if (entry.intersectionRatio >= 0.08 || entry.boundingClientRect.top < window.innerHeight * 0.92) {
                  entry.target.classList.add('is-visible')
                }
        }
      },
      { threshold: [0, 0.08] },
    )

  for (const el of targets) observer.observe(el)
  return () => observer.disconnect()
}
