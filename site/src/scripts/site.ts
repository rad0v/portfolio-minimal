const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)
const $$ = <T extends HTMLElement>(s: string) => Array.from(document.querySelectorAll<T>(s))

/* reveal on scroll */
const reveal = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in')
        reveal.unobserve(e.target)
      }
    }),
  { threshold: 0.12 },
)
$$('.reveal').forEach((el) => reveal.observe(el))

/* scroll progress */
const bar = $('#progress')
if (bar) {
  let raf = 0
  const update = () => {
    raf = 0
    const max = document.documentElement.scrollHeight - window.innerHeight
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
  }
  const on = () => { if (!raf) raf = requestAnimationFrame(update) }
  update()
  addEventListener('scroll', on, { passive: true })
  addEventListener('resize', on)
}

/* mobile menu */
const btn = $('#menu-btn')
const menu = $('#mnav')
if (btn && menu) {
  const set = (open: boolean) => {
    menu.hidden = !open
    btn.setAttribute('aria-expanded', String(open))
    btn.textContent = open ? 'Close' : 'Menu'
  }
  btn.addEventListener('click', () => set(menu.hidden))
  menu.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) set(false) })
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { set(false); btn.focus() } })
  matchMedia('(min-width: 768px)').addEventListener('change', (m) => { if (m.matches) set(false) })
}

/* home: current section → nav state + counter */
if ($('[data-home]')) {
  const counter = $('#counter')
  const n = $('#counter-n')
  const label = $('#counter-label')
  const setNav = (id: string | null) =>
    $$('[data-nav]').forEach((a) => (a.dataset.nav === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')))
  let currentId: string | null = null
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const el = e.target as HTMLElement
        if (e.isIntersecting) {
          currentId = el.id
          setNav(el.id)
          if (n) n.textContent = `${el.dataset.sec}/05`
          if (label) label.textContent = el.dataset.label ?? ''
          counter?.setAttribute('data-show', '')
        } else if (currentId === el.id) {
          currentId = null
          setNav(null)
          counter?.removeAttribute('data-show')
        }
      }),
    { rootMargin: '-45% 0px -50% 0px' },
  )
  $$('[data-sec]').forEach((el) => io.observe(el))
}
