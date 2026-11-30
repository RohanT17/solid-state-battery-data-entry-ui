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

export function CycleLifeConstant({ data, onChange, focusFieldKey, onFocusConsumed }: Props) {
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
          <input ref={setRef('clcChargeVoltageCutoff')} type="number" step="any" value={data.clcChargeVoltageCutoff} onChange={set('clcChargeVoltageCutoff')} placeholder="e.g. 4.2" />
        </Field>

        <Field label="Discharge Voltage Cut-off" unit="V">
          <input ref={setRef('clcDischargeVoltageCutoff')} type="number" step="any" value={data.clcDischargeVoltageCutoff} onChange={set('clcDischargeVoltageCutoff')} placeholder="e.g. 2.5" />
        </Field>

        <Field label="Charging Current Density" unit="mA/cm²">
          <input ref={setRef('clcChargingCurrentDensity')} type="number" min={0} step="any" value={data.clcChargingCurrentDensity} onChange={set('clcChargingCurrentDensity')} placeholder="e.g. 0.1" />
        </Field>

        <Field label="Current Density (Constant)" unit="mA/cm²">
          <input ref={setRef('clcConstantCurrentDensity')} type="number" min={0} step="any" value={data.clcConstantCurrentDensity} onChange={set('clcConstantCurrentDensity')} placeholder="e.g. 0.5" />
        </Field>

        <Field label="Areal Capacity" unit="mAh/cm²">
          <input ref={setRef('clcArealCapacity')} type="number" min={0} step="any" value={data.clcArealCapacity} onChange={set('clcArealCapacity')} placeholder="e.g. 1.0" />
        </Field>

        <Field label="Cycle Life">
          <input ref={setRef('clcCycleLife')} type="number" min={0} value={data.clcCycleLife} onChange={set('clcCycleLife')} placeholder="e.g. 500" />
        </Field>

        <Field label="Cycle Life Criteria">
          <select ref={setRef('clcCycleLifeCriteria')} value={data.clcCycleLifeCriteria} onChange={(e) => onChange({ clcCycleLifeCriteria: e.target.value })}>
            <option value="">Select criteria</option>
            {CRITERIA.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>

        <Field label="Total Discharge Areal Capacity Passed" unit="mAh/cm²">
          <input ref={setRef('clcTotalDischargeArealCapacity')} type="number" min={0} step="any" value={data.clcTotalDischargeArealCapacity} onChange={set('clcTotalDischargeArealCapacity')} placeholder="e.g. 500" />
        </Field>
      </FormGrid>

      <Field label="Comments" optional>
        <textarea ref={setRef('clcComments')} value={data.clcComments} onChange={set('clcComments')}
          placeholder="Any notes…" style={{ minHeight: '72px' }} />
      </Field>
    </div>
  )
}