import { useRef, useEffect } from 'react'
import type { AnodeData } from '@/types'
import { Field, FormGrid } from '@/components/UI'

const ACTIVE_MATERIAL_PREPARATIONS = ['Sol-Gel', 'CVD', 'ALD', 'Plating', 'Sputtering', 'Spray Pyrolysis', 'Evaporation', 'Press', 'Sol gel', 'Doctor Blade', 'Other', 'None']
const INTERLAYER_TYPES = ['Polymer', 'Metal', 'Metal Oxide', 'Carbon', 'Phosphorous Nitrides', 'Sulfide Based', 'Other-interlayer', 'None']
const COATING_PREPARATION_METHODS = ['Wet Chemical', 'Spray Coating', 'PLD', 'CVD', 'ALD', 'Spark Plasma Sintered', 'No Active Material Coating']

function flashElement(el: HTMLElement) {
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  const orig = el.style.outline
  el.style.outline = '2px solid var(--danger, #c0392b)'
  el.style.outlineOffset = '2px'
  setTimeout(() => { el.style.outline = orig; el.style.outlineOffset = '' }, 2000)
}

interface Props {
  data: AnodeData
  onChange: (patch: Partial<AnodeData>) => void
  focusFieldKey: string | null
  onFocusConsumed: () => void
}

export function AnodeLayer({ data, onChange, focusFieldKey, onFocusConsumed }: Props) {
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
    (key: keyof AnodeData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      onChange({ [key]: e.target.value })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <FormGrid cols={2}>

        <Field label="Active Material Preparation with Binder/SE" style={{ gridColumn: 'span 2' }}>
          <select ref={setRef('activeMaterialPreparation')} value={data.activeMaterialPreparation} onChange={set('activeMaterialPreparation')}>
            <option value="">Select a preparation method</option>
            {ACTIVE_MATERIAL_PREPARATIONS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Field>

        <Field label="Heat Treatment Temp" unit="°C">
          <input ref={setRef('heatTreatmentTempC')} type="number" step="any" value={data.heatTreatmentTempC} onChange={set('heatTreatmentTempC')} placeholder="e.g. 120" />
        </Field>

        <Field label="Anode Thickness" unit="µm">
          <input ref={setRef('anodeThicknessUm')} type="number" min={0} step="any" value={data.anodeThicknessUm} onChange={set('anodeThicknessUm')} placeholder="e.g. 150" />
        </Field>

        <Field label="Interlayer Type">
          <select ref={setRef('interlayerType')} value={data.interlayerType} onChange={set('interlayerType')}>
            <option value="">Select an interlayer type</option>
            {INTERLAYER_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </Field>

        <Field label="Coating Preparation Method">
          <select ref={setRef('coatingPreparationMethod')} value={data.coatingPreparationMethod} onChange={set('coatingPreparationMethod')}>
            <option value="">Select a coating preparation method</option>
            {COATING_PREPARATION_METHODS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Field>

        <Field label="Interlayer Thickness" unit="µm">
          <input ref={setRef('interlayerThicknessUm')} type="number" min={0} step="any" value={data.interlayerThicknessUm} onChange={set('interlayerThicknessUm')} placeholder="e.g. 10" />
        </Field>

        <Field label="Areal Active Material Loading" unit="mg/cm²">
          <input ref={setRef('arealLoadingMgCm2')} type="number" min={0} step="any" value={data.arealLoadingMgCm2} onChange={set('arealLoadingMgCm2')} placeholder="e.g. 10.5" />
        </Field>

        <Field label="Layer Area" unit="cm²">
          <input ref={setRef('layerAreaCm2')} type="number" min={0} step="any" value={data.layerAreaCm2} onChange={set('layerAreaCm2')} placeholder="e.g. 1.27" />
        </Field>

        <Field label="Initial Theoretical Areal Capacity" unit="mAh/cm²" style={{ gridColumn: 'span 2' }}>
          <input ref={setRef('initialTheoreticalArealCapacity')} type="number" min={0} step="any" value={data.initialTheoreticalArealCapacity} onChange={set('initialTheoreticalArealCapacity')} placeholder="e.g. 3.8" />
        </Field>

      </FormGrid>

      <Field label="Anode Preparation and Layer Properties Comments" optional>
        <textarea ref={setRef('layerComments')} value={data.layerComments} onChange={set('layerComments')}
          placeholder="Any notes about anode preparation or layer properties…" style={{ minHeight: '80px' }} />
      </Field>
    </div>
  )
}