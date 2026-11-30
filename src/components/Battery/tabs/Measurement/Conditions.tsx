import { useRef, useEffect } from 'react'
import type { MeasurementData } from '@/types'
import { Field, FormGrid } from '@/components/UI'

function flashElement(el: HTMLElement) {
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  const orig = el.style.outline
  el.style.outline = '2px solid var(--danger, #c0392b)'
  el.style.outlineOffset = '2px'
  setTimeout(() => { el.style.outline = orig; el.style.outlineOffset = '' }, 2000)
}

interface Props {
  data: MeasurementData
  onChange: (patch: Partial<MeasurementData>) => void
  focusFieldKey: string | null
  onFocusConsumed: () => void
}

export function Conditions({ data, onChange, focusFieldKey, onFocusConsumed }: Props) {
  const refs = useRef<Record<string, HTMLElement | null>>({})
  const setRef = (key: string) => (el: HTMLElement | null) => { refs.current[key] = el }

  useEffect(() => {
    if (!focusFieldKey) return
    const field = focusFieldKey.split('.')[1]
    if (!field) return
    const t = setTimeout(() => {
      const el = refs.current[field]
      if (el) { flashElement(el); onFocusConsumed() }
    }, 200)
    return () => clearTimeout(t)
  }, [focusFieldKey])

  const set =
    (key: keyof MeasurementData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange({ [key]: e.target.value })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <FormGrid cols={2}>
        <Field label="Temperature" unit="°C">
          <input ref={setRef('temperatureC')} type="number" value={data.temperatureC} onChange={set('temperatureC')} placeholder="e.g. 25" />
        </Field>

        <Field label="Mechanical Condition" unit="MPa">
          <input ref={setRef('mechanicalConditionMpa')} type="number" min={0} step="any" value={data.mechanicalConditionMpa} onChange={set('mechanicalConditionMpa')} placeholder="e.g. 10" />
        </Field>
      </FormGrid>

      <Field label="Comments" optional>
        <textarea ref={setRef('conditionsComments')} value={data.conditionsComments} onChange={set('conditionsComments')}
          placeholder="Any notes about test conditions…" style={{ minHeight: '72px' }} />
      </Field>
    </div>
  )
}