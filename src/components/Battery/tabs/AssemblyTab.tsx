import { useRef, useEffect } from 'react'
import type { AssemblyData } from '@/types'
import { Field, FormGrid } from '@/components/UI'

const CASING_TYPES = ['Coin', 'Pouch', 'Split Cell', 'Other']

function flashElement(el: HTMLElement) {
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  const orig = el.style.outline
  el.style.outline = '2px solid var(--danger, #c0392b)'
  el.style.outlineOffset = '2px'
  setTimeout(() => { el.style.outline = orig; el.style.outlineOffset = '' }, 2000)
}

interface Props {
  data: AssemblyData
  onChange: (patch: Partial<AssemblyData>) => void
  focusFieldKey: string | null
  onFocusConsumed: () => void
}

export function AssemblyTab({ data, onChange, focusFieldKey, onFocusConsumed }: Props) {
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
    (key: keyof AssemblyData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      onChange({ [key]: e.target.value } as Partial<AssemblyData>)

  return (
    <FormGrid cols={2}>
      <Field label="Type of cell casing">
        <select ref={setRef('cellCasingType')} value={data.cellCasingType} onChange={set('cellCasingType')}>
          <option value="">Select a casing type</option>
          {CASING_TYPES.map((c) => <option key={c}>{c}</option>)}
        </select>
      </Field>

      <Field label="Heat treatment temp" unit="°C" optional>
        <input ref={setRef('heatTreatmentTempC')} type="number" value={data.heatTreatmentTempC} onChange={set('heatTreatmentTempC')} placeholder="e.g. 100" />
      </Field>

      <Field label="Applied pressure during assembly" unit="MPa" optional>
        <input ref={setRef('appliedPressureMpa')} type="number" min={0} step="0.1" value={data.appliedPressureMpa} onChange={set('appliedPressureMpa')} placeholder="e.g. 50" />
      </Field>

      <Field label="Comments" optional style={{ gridColumn: 'span 2' }}>
        <textarea ref={setRef('comments')} value={data.comments} onChange={set('comments')}
          placeholder="Any notes about this cell's assembly…" style={{ minHeight: '80px' }} />
      </Field>
    </FormGrid>
  )
}