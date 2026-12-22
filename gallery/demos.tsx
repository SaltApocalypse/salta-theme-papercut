import { useState } from 'react'
import {
  ArrowUpRight,
  Bell,
  ChevronDown,
  Layers,
  MousePointer2,
  PanelTop,
  SquareMousePointer,
  TextCursorInput,
  ToggleLeft,
  MessageSquare,
} from 'lucide-react'
import { theme } from '../src/theme'
import { Playground, Flag, Caption, Pick, Samples } from './ui'
import type { AlertVariant, ButtonSize, ButtonVariant, DropdownWidth } from '../src/components'

const { Alert, Button, LightButton, Dropdown, Input, Panel, Toggle, Tooltip, ThemeBackground } =
  theme.components
export const demos = {
  Button: {
    title: 'Button',
    group: 'Actions',
    icon: MousePointer2,
    note: 'Change the label and states, then copy the live JSX.',
    render: () => <Buttons light={false} />,
  },
  LightButton: {
    title: 'Light button',
    group: 'Actions',
    icon: SquareMousePointer,
    note: 'Try a compact action with text or an icon.',
    render: () => <Buttons light />,
  },
  Input: {
    title: 'Input',
    group: 'Forms',
    icon: TextCursorInput,
    note: 'Edit a field and check its focus and read-only states.',
    render: Inputs,
  },
  Dropdown: {
    title: 'Dropdown',
    group: 'Forms',
    icon: ChevronDown,
    note: 'Choose a destination and inspect an unavailable option.',
    render: Menus,
  },
  Toggle: {
    title: 'Toggle',
    group: 'Forms',
    icon: ToggleLeft,
    note: 'Click the switch or focus it and press Space.',
    render: Toggles,
  },

  Panel: {
    title: 'Panel',
    group: 'Surfaces',
    icon: PanelTop,
    note: 'Preview a content surface and change its emphasis.',
    render: Panels,
  },

  ThemeBackground: {
    title: 'Theme background',
    group: 'Surfaces',
    icon: Layers,
    note: 'Inspect the pattern used behind this gallery.',
    render: Background,
  },
  Tooltip: {
    title: 'Tooltip',
    group: 'Feedback',
    icon: MessageSquare,
    note: 'Choose a placement and hover over the trigger.',
    render: Tips,
  },
  Alert: {
    title: 'Alert',
    group: 'Feedback',
    icon: Bell,
    note: 'Send a temporary notification to the top of the page.',
    render: Alerts,
  },
}
function Buttons({ light }: { light: boolean }) {
  const [text, edit] = useState('Continue'),
    [count, click] = useState(0),
    [icon, show] = useState(true),
    [disabled, disable] = useState(false)
  const name = light ? 'LightButton' : 'Button'
  const content = (
    <>
      {text}
      {icon && <ArrowUpRight size={16} />}
    </>
  )
  const common = { 'aria-label': text || 'Preview action', disabled, onClick: () => click(count + 1) }
  const variants: ButtonVariant[] = ['primary', 'success', 'warning', 'error', 'info', 'neutral']
  const sizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg']
  const [size, resize] = useState<ButtonSize>('md'),
    [variant, choose] = useState<ButtonVariant>('primary'),
    [active, select] = useState(false),
    [square, shape] = useState(false),
    [ghost, flatten] = useState(false)
  const props = { ...common, size, square }
  const face = square ? <ArrowUpRight size={16} /> : content
  const code =
    '<' +
    name +
    ' size="' +
    size +
    '"' +
    (light ? (active ? ' active' : '') : ' variant="' + variant + '"' + (ghost ? ' ghost' : '')) +
    (square ? ' square aria-label="Open"' : '') +
    (disabled ? ' disabled' : '') +
    '>' +
    (square ? '' : '{' + JSON.stringify(text) + '}') +
    (icon || square ? ' <ArrowUpRight size={16} />' : '') +
    '</' +
    name +
    '>'
  return (
    <>
      <Playground
        code={code}
        controls={
          <>
            {!light && <Pick label="Variant" value={variant} set={choose} values={variants} />}
            <Pick label="Size" values={sizes} value={size} set={resize} />
            {!square && (
              <>
                <Caption value={text} set={edit} />
                <Flag label="Show icon" value={icon} set={show} />
              </>
            )}
            <Flag label="Square" value={square} set={shape} />
            {light ? (
              <Flag label="Active" value={active} set={select} />
            ) : (
              <Flag label="Ghost" value={ghost} set={flatten} />
            )}
            <Flag label="Disabled" value={disabled} set={disable} />
          </>
        }
        foot={'Clicks / ' + count}
      >
        {light ? (
          <LightButton active={active} {...props}>
            {face}
          </LightButton>
        ) : (
          <Button variant={variant} ghost={ghost} {...props}>
            {face}
          </Button>
        )}
      </Playground>
      {light ? (
        <Samples title="Sizes">
          {sizes.map((s) => (
            <LightButton key={s} size={s} active={s === size} onClick={() => resize(s)}>
              {s.toUpperCase()}
            </LightButton>
          ))}
        </Samples>
      ) : (
        <Samples title="Variants">
          {variants.map((v) => (
            <Button
              key={v}
              variant={v}
              onClick={() => {
                choose(v)
                flatten(false)
              }}
            >
              {v[0].toUpperCase() + v.slice(1)}
            </Button>
          ))}
        </Samples>
      )}
    </>
  )
}
function Toggles() {
  const [on, set] = useState(true),
    [disabled, disable] = useState(false)
  return (
    <Playground
      controls={
        <>
          <Flag label="Checked" value={on} set={set} />
          <Flag label="Disabled" value={disabled} set={disable} />
        </>
      }
      foot={on ? 'On' : 'Off'}
      code={
        '<Toggle aria-label="Updates" checked={' +
        on +
        '} onChange={setChecked}' +
        (disabled ? ' disabled' : '') +
        ' />'
      }
    >
      <Toggle aria-label="Updates" checked={on} disabled={disabled} onChange={set} />
    </Playground>
  )
}
function Inputs() {
  const [text, set] = useState('Station 01'),
    [locked, lock] = useState(false),
    [disabled, disable] = useState(false)

  return (
    <Playground
      controls={
        <>
          <Flag label="Read only" value={locked} set={lock} />
          <Flag label="Disabled" value={disabled} set={disable} />
        </>
      }
      foot={text.length + ' / 60'}
      code={
        '<Input aria-label="Station" value={value} onChange={e => setValue(e.currentTarget.value)}' +
        (locked ? ' readOnly' : '') +
        (disabled ? ' disabled' : '') +
        ' />'
      }
    >
      <div className="preview-input">
        <Input
          aria-label="Station"
          maxLength={60}
          value={text}
          placeholder="Station"
          disabled={disabled}
          readOnly={locked}
          onChange={(e) => set(e.currentTarget.value)}
        />
      </div>
    </Playground>
  )
}
function Menus() {
  const [value, set] = useState('home'),
    [available, enable] = useState(false)
  const options = [
    { label: 'Home', value: 'home' },
    { label: 'Observatory', value: 'observatory' },
    { label: 'Archive', value: 'archive', disabled: !available },
  ]
  const [width, resize] = useState<DropdownWidth>('md')
  return (
    <Playground
      controls={
        <>
          <Flag
            label="Open archive"
            value={available}
            set={(v) => {
              enable(v)
              if (!v && value === 'archive') set('home')
            }}
          />
          <Pick
            label="Width"
            values={['content', 'sm', 'md', 'lg'] as const}
            value={width}
            set={resize}
          />
        </>
      }
      foot={'Selected / ' + value}
      code={
        'const options = ' +
        JSON.stringify(options, null, 2) +
        '\n\n<Dropdown options={options} value={value} onChange={setValue}' +
        ' width="' +
        width +
        '"' +
        ' />'
      }
    >
      <Dropdown options={options} value={value} onChange={set} width={width} aria-label="Destination" />
    </Playground>
  )
}
function Panels() {
  const [revision, replay] = useState(0)
  const [active, set] = useState(true)
  const [tape, stick] = useState(true),
    [tilt, rotate] = useState(true),
    [layered, layer] = useState(true),
    [highlight, tint] = useState(false)
  return (
    <Playground
      controls={
        <>
          <Flag label="Active" value={active} set={set} />
          <button className="minor" onClick={() => replay((n) => n + 1)}>Replay content</button>
          <Flag label="Tape" value={tape} set={stick} />
          <Flag label="Tilt" value={tilt} set={rotate} />
          <Flag label="Layered" value={layered} set={layer} />
          <Flag label="Highlight" value={highlight} set={tint} />
        </>
      }
      code={
        '<Panel' +
        (active ? ' active' : '') +
        (tape ? '' : ' tape={false}') +
        (tilt ? '' : ' tilt={false}') +
        (layered ? '' : ' layered={false}') +
        (highlight ? ' highlight' : '') +
        '><div data-salta-motion="content">Field notes</div></Panel>'
      }
    >
      <Panel active={active} tape={tape} tilt={tilt} layered={layered} highlight={highlight}>
        <div key={revision} className="note-body" data-salta-motion="content">
          <b>Field notes</b>
          {active && <div aria-hidden data-salta-motion="focus" className="h-px bg-primary opacity-0" />}
          <p>New observations are ready for review.</p>
        </div>
      </Panel>
    </Playground>
  )
}
function Background() {
  const [size, resize] = useState('24'),
    [alpha, adjust] = useState('8')
  return (
    <Playground
      controls={
        <>
          <Pick label="Spacing (px)" values={['12', '24', '36', '48']} value={size} set={resize} />
          <Pick label="Opacity (%)" values={['4', '8', '16', '24']} value={alpha} set={adjust} />
        </>
      }
      code={'<ThemeBackground gridSize={' + size + '} gridAlpha={' + Number(alpha) / 100 + '} />'}
    >
      <ThemeBackground
        className="embedded-wall"
        gridSize={Number(size)}
        gridAlpha={Number(alpha) / 100}
      />
    </Playground>
  )
}
function Tips() {
  const [position, set] = useState<NonNullable<React.ComponentProps<typeof Tooltip>['position']>>('top')
  return (
    <Playground
      controls={
        <Pick
          label="Position"
          values={['top', 'bottom', 'left', 'right'] as const}
          value={position}
          set={set}
        />
      }
      code={'<Tooltip content="Details" position="' + position + '"><button>Hover me</button></Tooltip>'}
    >
      <Tooltip content="Details" position={position}>
        <button className="minor">Hover me</button>
      </Tooltip>
    </Playground>
  )
}
function Alerts() {
  const [variant, set] = useState<AlertVariant>('success'),
    [duration, time] = useState('2500'),
    [key, show] = useState(0)
  const [open, toggle] = useState(false)
  return (
    <Playground
      controls={
        <>
          <Pick
            label="Variant"
            values={['success', 'info', 'warning', 'error'] as const}
            value={variant}
            set={set}
          />
          <Pick label="Duration (ms)" values={['1000', '2500', '5000']} value={duration} set={time} />
        </>
      }
      code={
        '<Alert variant="' +
        variant +
        '" duration={' +
        duration +
        '} onClose={dismiss}>Sample notification</Alert>'
      }
    >
      <Button
        onClick={() => {
          show(key + 1)
          toggle(true)
        }}
      >
        Show alert
      </Button>
      {open && (
        <Alert key={key} duration={Number(duration)} variant={variant} onClose={() => toggle(false)}>
          Sample notification
        </Alert>
      )}
    </Playground>
  )
}
