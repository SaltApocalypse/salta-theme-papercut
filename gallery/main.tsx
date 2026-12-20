import { useEffect, useState, useRef, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Menu,
  Search,
  X,
  ChevronRight,
  Palette as PaletteIcon,
  Layers,
  type LucideIcon,
} from 'lucide-react'
import { theme } from '../src/theme'
import { version } from '../package.json'
import { demos } from './demos'
import { CopyCode, Palette, ResetContext } from './ui'
import './style.css'

type Entry = { title: string; icon: LucideIcon; group: string; note: string; render: ComponentType }
const catalog: Record<keyof typeof theme.components | 'Tokens', Entry> = {
  ...demos,
  Tokens: {
    title: 'Color tokens',
    group: 'Foundations',
    icon: PaletteIcon,
    note: 'Select a color to copy its CSS variable.',
    render: Palette,
  },
}
const pages = Object.entries(catalog)
const groups = [...new Set(pages.map(([, item]) => item.group))]
const { Toggle, ThemeBackground } = theme.components
function Gallery() {
  const [query, search] = useState('')
  const [hash, navigate] = useState(location.hash.slice(1))
  const [mobile, show] = useState(false)
  const [epoch, reset] = useState(0)
  const [reduce, setReduce] = useState(false)
  const [dark, setDark] = useState(false)
  function change(v: boolean) {
    document.documentElement.dataset.theme = v ? 'papercut-dark' : 'papercut'
    setDark(v)
  }
  const input = useRef<HTMLInputElement>(null)
  const [id, demo] = pages.find(([key]) => key === hash) ?? pages[0]
  const matches = pages.filter(([key, item]) =>
    [key, item.title, item.group].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  )
  useEffect(() => {
    const route = () => {
      navigate(location.hash.slice(1))
      show(false)
      window.scrollTo(0, 0)
    }
    const keys = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !(e.target as HTMLElement).closest('input,select,textarea,[contenteditable]')
      ) {
        e.preventDefault()
        show(true)
        requestAnimationFrame(() => input.current?.focus())
      }
      if (e.key === 'Escape' && document.activeElement === input.current) {
        search('')
        input.current?.blur()
        show(false)
      }
    }
    window.addEventListener('hashchange', route)
    window.addEventListener('keydown', keys)
    return () => {
      window.removeEventListener('hashchange', route)
      window.removeEventListener('keydown', keys)
    }
  }, [])
  const Demo = demo.render
  const number = String(pages.findIndex(([key]) => key === id) + 1).padStart(2, '0')
  return (
    <div className="gallery" data-reduced={reduce}>
      <ThemeBackground className="wallpaper" />
      <header className="masthead">
        <div className="brand">
          <span className="logo">
            <Layers size={22} strokeWidth={2.3} />
          </span>
          <b>{theme.name}</b>
          <span>UI Gallery</span>
          <code>v{version}</code>
        </div>
        <div className="tools">
          <span className="preference">
            Dark theme
            <Toggle aria-label="Dark theme" checked={dark} onChange={change} />
          </span>
          <span className="preference">
            Reduce motion
            <Toggle aria-label="Reduce motion" checked={reduce} onChange={setReduce} />
          </span>
          <button
            className="browse"
            aria-label="Browse components"
            aria-expanded={mobile}
            onClick={() => show(!mobile)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <div className="shell">
        <nav className="catalog" data-open={mobile} aria-label="Components">
          <label className="find">
            <Search size={16} />
            <input
              aria-label="Find component"
              type="search"
              placeholder="Find component"
              ref={input}
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && matches.length) {
                  location.hash = matches[0][0]
                  show(false)
                  e.currentTarget.blur()
                }
              }}
            />
            {!query && <kbd>/</kbd>}
          </label>
          {groups.map((group) => {
            const results = matches.filter(([, item]) => item.group === group)
            if (!results.length) return null
            return (
              <section key={group}>
                <h2>{group}</h2>
                {results.map(([key, { title, icon: Icon }]) => (
                  <a
                    key={key}
                    href={'#' + key}
                    aria-current={key === id ? 'page' : undefined}
                    onClick={() => show(false)}
                  >
                    <Icon size={17} />
                    {title}
                    {key === id && <ChevronRight size={15} />}
                  </a>
                ))}
              </section>
            )
          })}
          {!matches.length && (
            <button className="minor" onClick={() => search('')}>
              No matches · Clear filter
            </button>
          )}
          <code className="package">@salta/theme-{theme.id}</code>
        </nav>
        <main key={id}>
          <div className="eyebrow">
            <i />
            {demo.group}
            <span /> {number}
          </div>
          <h1>{demo.title}</h1>
          <p className="intro">{demo.note}</p>
          <ResetContext.Provider value={() => reset((n) => n + 1)}>
            <Demo key={epoch} />
          </ResetContext.Provider>
          <section className="sheet imports">
            <h2>Import</h2>
            <CopyCode
              label="Copy import"
              code={
                'import { ' +
                (id === 'Tokens' ? 'theme' : id) +
                " } from '@salta/theme-" +
                theme.id +
                (id === 'Tokens' ? "/tokens'" : "/components'")
              }
            />
          </section>
        </main>
      </div>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<Gallery />)
