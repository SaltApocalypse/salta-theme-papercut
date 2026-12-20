import { createContext, useContext, useState, type ReactNode } from 'react'
import { Check, Copy, RotateCcw } from 'lucide-react'
import { theme } from '../src/theme'
import { theme as palette } from '../src/tokens'
export const ResetContext = createContext<() => void>(() => {})
const { Toggle } = theme.components

async function copy(text: string, element: HTMLElement) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    window.getSelection()?.selectAllChildren(element)
    return false
  }
}
export function CopyCode({ code, label = 'Copy JSX' }: { code: string; label?: string }) {
  const [last, set] = useState<string>()
  const done = last === code
  return (
    <div className="snippet">
      <code>{code}</code>
      <button
        className="minor"
        aria-label={label}
        onClick={async (e) => {
          const ok = await copy(code, e.currentTarget.previousElementSibling as HTMLElement)
          if (ok) set(code)
        }}
      >
        {done ? <Check size={14} /> : <Copy size={14} />}
        {done ? 'Copied' : 'Copy'}
      </button>
    </div>
  )
}
export function Playground({
  children,
  controls,
  code,
  foot,
}: {
  children: ReactNode
  controls?: ReactNode
  code: string
  foot?: ReactNode
}) {
  const reset = useContext(ResetContext)
  return (
    <section className="sheet">
      <div className="sheet-title">
        <h2>Playground</h2>
        <button className="minor" onClick={reset}>
          <RotateCcw size={14} />
          Reset
        </button>
      </div>
      <div className="split" data-controls={!!controls}>
        <div className="example" data-preview="">
          <div className="target">{children}</div>
          {foot && <output>{foot}</output>}
        </div>
        {controls && <div className="inspector">{controls}</div>}
      </div>
      <CopyCode code={code} />
    </section>
  )
}
export function Samples({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="sheet">
      <h2>{title}</h2>
      <div className="examples">{children}</div>
    </section>
  )
}
export function Flag({
  label,
  value,
  set,
}: {
  label: string
  value: boolean
  set: (v: boolean) => void
}) {
  return (
    <div className="option">
      {label}
      <Toggle aria-label={label} checked={value} onChange={set} />
    </div>
  )
}
export function Pick<T extends string>({
  label,
  values,
  value,
  set,
}: {
  label: string
  values: readonly T[]
  value: T
  set: (value: T) => void
}) {
  return (
    <label className="option">
      {label}
      <select aria-label={label} value={value} onChange={(e) => set(e.currentTarget.value as T)}>
        {values.map((v) => (
          <option key={v}>{v}</option>
        ))}
      </select>
    </label>
  )
}
export function Caption({ value, set }: { value: string; set: (v: string) => void }) {
  return (
    <label className="option">
      Label
      <input
        aria-label="Label"
        value={value}
        maxLength={24}
        onChange={(e) => set(e.currentTarget.value)}
      />
    </label>
  )
}
export function Palette() {
  const [selected, set] = useState('')
  return (
    <div className="swatches">
      {[...Object.keys(palette.colors), 'papercutInk', 'primarySoft'].map((key) => {
        const name = '--color-' + key.replace(/([A-Z]|\d+)/g, '-$1').toLowerCase()
        const token = 'var(' + name + ')'
        const color = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
        return (
          <button
            key={name}
            className="swatch"
            onClick={async (e) => {
              if (await copy(token, e.currentTarget.querySelector('code')!)) set(key)
            }}
          >
            <i style={{ backgroundColor: token }} />
            <b>{key}</b>
            <code>{selected === key ? 'Copied' : token}</code>
            <span>{color}</span>
          </button>
        )
      })}
    </div>
  )
}
