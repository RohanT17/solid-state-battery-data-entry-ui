import { useRef, useEffect } from 'react'
import type { MeasurementData } from '@/types'
import { Field, FormGrid } from '@/components/UI'

const CRITERIA = ['Failure', '80% capacity retention', 'End of graph']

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

export function CycleLifeVariable({ data, onChange, focusFieldKey, onFocusConsumed }: Props) {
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
        <Field label="Charge Voltage Cut-off" unit="V">
          <input ref={setRef('clvChargeVoltageCutoff')} type="number" step="any" value={data.clvChargeVoltageCutoff} onChange={set('clvChargeVoltageCutoff')} placeholder="e.g. 4.2" />
        </Field>

        <Field label="Discharge Voltage Cut-off" unit="V">
          <input ref={setRef('clvDischargeVoltageCutoff')} type="number" step="any" value={data.clvDischargeVoltageCutoff} onChange={set('clvDischargeVoltageCutoff')} placeholder="e.g. 2.5" />
        </Field>

        <Field label="Cycle Life">
          <input ref={setRef('clvCycleLife')} type="number" min={0} value={data.clvCycleLife} onChange={set('clvCycleLife')} placeholder="e.g. 300" />
        </Field>

        <Field label="Cycle Life Criteria">
          <select ref={setRef('clvCycleLifeCriteria')} value={data.clvCycleLifeCriteria} onChange={(e) => onChange({ clvCycleLifeCriteria: e.target.value })}>
            <option value="">Select criteria</option>
            {CRITERIA.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>

        <Field label="Total Areal Capacity Passed" unit="mAh/cm²" style={{ gridColumn: 'span 2' }}>
          <input ref={setRef('clvTotalArealCapacity')} type="number" min={0} step="any" value={data.clvTotalArealCapacity} onChange={set('clvTotalArealCapacity')} placeholder="e.g. 300" />
        </Field>
      </FormGrid>

      <Field label="Comments" optional>
        <textarea ref={setRef('clvComments')} value={data.clvComments} onChange={set('clvComments')}
          placeholder="Any notes…" style={{ minHeight: '72px' }} />
      </Field>
    </div>
  )
}