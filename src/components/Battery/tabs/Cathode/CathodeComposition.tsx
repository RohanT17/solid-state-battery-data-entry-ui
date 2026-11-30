import { useRef, useEffect } from 'react'
import type { CathodeData } from '@/types'
import { Field } from '@/components/UI'

const AM_FAMILIES = ['Li', 'Na']

const AM_TYPES_BY_FAMILY: Record<string, string[]> = {
  'Li': ['Sulfur', 'Transition Metal Oxide', 'Phosphate', 'Silicates', 'Borates', 'Fluorophosphates', 'Fluorosulphates'],
  'Na': ['Sulfur', 'Transition Metal Oxide', 'Phosphate Fluoro', 'Organic Metallic'],
}

const AM_MATERIALS_BY_FAMILY_AND_TYPE: Record<string, Record<string, string[]>> = {
  'Li': {
    'Sulfur':                ['Li2S', 'Sulfur (Elemental)', 'SPAN', 'Other'],
    'Transition Metal Oxide':['LMnO', 'NMC111', 'NMC811', 'NMC622', 'NMC523', 'LCO', 'NCA', 'LMnNiO', 'LNO', 'LVO', 'NMC Other', 'Other'],
    'Phosphate':             ['LiFePO4', 'LiMnPO4', 'LiCoPO4', 'LiNiPO4', 'LiVPO4', 'Other'],
    'Silicates':             ['Li2FeSiO4', 'Li2MnSiO4', 'Li2CoSiO4', 'Other'],
    'Borates':               ['LiFeBO3', 'LiCoBO3', 'LiMnBO3', 'Other'],
    'Fluorophosphates':      ['Li(Na)VPO4F', 'Na3V2(PO4)2F3', 'Li5V(PO4)2F2', 'Li(Na)2FePO4F', 'Li(Na)2MnPO4F', 'Li(Na)2CoPO4F', 'Li(Na)2NiPO4F', 'Other'],
    'Fluorosulphates':       ['LiFeSO4F', 'LiMSO4F (M = Co, Ni)', 'LiMnSO4F', 'Other'],
  },
  'Na': {
    'Sulfur':                ['Na2S', 'S', 'SPAN', 'FeS2', 'Other'],
    'Transition Metal Oxide':['NaCrO2', 'NaCoO2', 'NaTiO2', 'NaV2O5', 'NaVO2', 'NaMnO2', 'NaMnNiO', 'Other'],
    'Phosphate Fluoro':      ['NaFePO4', 'NaMnPO4', 'NaTi2(PO4)3', 'Na3V2O2(PO4)2F', 'Na2V3(PO4)3', 'Other'],
    'Organic Metallic':      ['Na2Fe(CN)6 (Including Doped)', 'Pyrene Tetraone', 'Other'],
  },
}

const COATINGS = ['Polymer', 'Metal', 'Metal Oxide', 'Carbon', 'Phosphorous Nitrides', 'Sulfide Based', 'Other-interlayer', 'None']

const ELECTROLYTE_FAMILIES = ['Li', 'Na']

const ELECTROLYTE_INORGANIC_SUBCATEGORIES: Record<string, string[]> = {
  'Li': ['LISICON Type', 'Argyrodite', 'NASICON Type', 'Nitride', 'Hydride', 'Perovskite', 'Garnet', 'Sulfide', 'Anti-Perovskite', 'Halide', 'LiPON', 'None'],
  'Na': ['Inorganic Crystalline', 'Sulfide', 'None'],
}

const ELECTROLYTE_INORGANIC_MATERIALS: Record<string, Record<string, string[]>> = {
  'Li': {
    'LISICON Type':   ['LiSiPO', 'Li3PS4', 'LiSiPS', 'LiGePS', 'Li14Zn(GeO4)4', 'Other'],
    'Argyrodite':     ['Li6PS5Br', 'Li6PS5Cl', 'Li2PS6', 'Li6PS5I', 'Li6PO5Cl', 'Other'],
    'NASICON Type':   ['LATP (Including Doped)', 'LTP (Including Doped)', 'LiGeP (Including Doped)', 'LHFP (Including Doped)', 'LZP (Including Doped)', 'LAGP', 'Other'],
    'Nitride':        ['Li3N', 'Li2PN4', 'LiSi2N3', 'LiPN2', 'Other'],
    'Hydride':        ['Li2NH', 'Li3(NH2)2I', 'LiBH4', 'LiAlH4', 'Other'],
    'Perovskite':     ['LiLaTiO2', 'LiSr2Ti2NbO9', 'LLTAO', 'LiNdTiO', 'Li3xLa2/3-xTiO3', 'Other'],
    'Garnet':         ['LLZO (Including Doped) - Tetragonal', 'LLZO (Including Doped) - Cubic', 'Li5La3Ta2O12', 'Li5La3Nb2O12', 'Li6BaLa2Ta2O12', 'Other'],
    'Sulfide':        ['X:Li2S-Y:PS5', 'LGPS', 'Li4GeS4', 'Other'],
    'Anti-Perovskite':['Li3OCl', 'Li3O(ClBr)', 'Li3OBr', 'LiBaClO', 'LiMgClO', 'LiCaClO', 'Other'],
    'Halide':         ['LiF–YF3', 'LiF–ScF3', 'Li3YCl6', 'Li2.5Y0.5Zr0.5Cl6', 'Li3ErCl6', 'Li3YbCl6', 'Li3YBr6', 'Li3ScCl6', 'Li3ScBr6', 'Li3ErI6', 'Li3ScI6', 'Li3YI6', 'Li3LaI6', 'LiYCl3', 'LiICl3', 'Li3InCl6', 'Other'],
    'LiPON':          ['Li3PO4 (Including Doped)', 'Li3PO4-2Li2O', 'Other'],
    'None':           ['None'],
  },
  'Na': {
    'Inorganic Crystalline': ['Na-β″-Al2O3 (Including Additives)', 'Na-β\'-Al2O3 (Including Additives)', 'NBA - Other', 'NZSP (NASICON - Including Doped)', 'NYZC', 'NBH', 'Other'],
    'Sulfide':               ['Na3PS4 - cubic', 'Na3SbS4', 'Na3PS4', 'Na11Sn2PS12', 'NPSO', 'Other'],
    'None':                  ['None'],
  },
}

const ELECTROLYTE_ORGANIC_SUBCATEGORIES: Record<string, string[]> = {
  'Li': ['Single Polymer', 'Polymer Blend', 'Organic Electrolytes', 'None'],
  'Na': ['Single Polymer', 'Polymer Blend', 'Organic Electrolyte', 'None'],
}

const ELECTROLYTE_ORGANIC_MATERIALS: Record<string, Record<string, string[]>> = {
  'Li': {
    'Single Polymer':      ['PEO-Based', 'Mxene-Based', 'PEGDA-Based', 'PAN-Based', '1,3 Dioxolane-Based', 'PBA-Based', 'PVDF-Based', 'PEG-Based', 'PTFE-Based', 'Other'],
    'Polymer Blend':       ['PEO-Based', 'Mxene-Based', 'PEGDA or PEGDMA - Based', 'PAN-Based', '1,3 Dioxolane-Based', 'PBA-Based', 'PVDF-Based', 'PEG-Based', 'PTFE-Based', 'Succinonitrile', 'Other'],
    'Organic Electrolytes':['Succinonitrile', 'Other'],
    'None':                ['None'],
  },
  'Na': {
    'Single Polymer':     ['PEO-Based', 'Mxene-Based', 'PEGDA-Based', 'PAN-Based', '1,3 Dioxolane-Based', 'PBA-Based', 'PVDF-Based', 'PEG-Based', 'PTFE-Based', 'Other'],
    'Polymer Blend':      ['PEO-Based', 'Mxene-Based', 'PEGDA-Based', 'PAN-Based', '1,3 Dioxolane-Based', 'PBA-Based', 'PVDF-Based', 'PEG-Based', 'PTFE-Based', 'Other'],
    'Organic Electrolyte':['Succinonitrile', 'Other'],
    'None':               ['None'],
  },
}

const BINDERS = ['PEO-Based', 'MEEP-Based', 'PO-Based', 'PSi-Based', 'PPG-Based', 'PVA-Based', 'PVDF-Based', 'PVP-Based', 'PTMC-Based', 'PAN-Based', 'Mxene-Based', 'PBA-Based', '1,3 Dioxolane-Based', 'PTFO-Based', 'SBR-Based', 'Cellulose-Based', 'PTFE-Based', 'PPC-Based', 'PVB-Based', 'PEGDA or PEGDMA-Based', 'None', 'Other']

const IONIC_SALT_FAMILIES = ['Li', 'Na', 'None']

const IONIC_SALT_MATERIALS: Record<string, string[]> = {
  'Li':   ['LiTFSi', 'LiPF6', 'LiCl04', 'LiBF6', 'LiCF3SO3', 'LiF', 'LiFSI', 'Other'],
  'Na':   ['NaPF6', 'NaClO4', 'NaTFSi', 'NaFSi', 'NaFNFSI', 'NaBr', 'NaPCPI', 'NaTCP', 'NaTIM', 'NaCF3SO3', 'NaCl', 'Other'],
  'None': ['None'],
}

const ADDITIVE_FAMILIES = ['Carbon Nitride', 'Li3BO3', 'Sulfide', 'Carbon Black', 'Carbon (other)', 'Metal Alloy', 'Other', 'None']

const sectionHeader = (title: string) => (
  <p style={{
    fontSize: '.78rem', fontWeight: 700, textTransform: 'uppercase',
    letterSpacing: '.06em', color: 'var(--text-3)',
    paddingBottom: '6px', borderBottom: '1px solid var(--border)', marginBottom: '2px',
  }}>
    {title}
  </p>
)

function DependentSelect({ label, value, options, disabled, disabledHint, onChange }: {
  label: string; value: string; options: string[]
  disabled: boolean; disabledHint: string; onChange: (v: string) => void
}) {
  return (
    <Field label={label}>
      <select value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)}
        style={disabled ? { opacity: 0.45, cursor: 'not-allowed' } : undefined}
        title={disabled ? disabledHint : undefined}>
        <option value="">{disabled ? disabledHint : `Select ${label.toLowerCase()}`}</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </Field>
  )
}

function flashElement(el: HTMLElement) {
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  const orig = el.style.outline
  el.style.outline = '2px solid var(--danger, #c0392b)'
  el.style.outlineOffset = '2px'
  setTimeout(() => { el.style.outline = orig; el.style.outlineOffset = '' }, 2000)
}

interface Props {
  data: CathodeData
  onChange: (patch: Partial<CathodeData>) => void
  focusFieldKey: string | null
  onFocusConsumed: () => void
}

export function CathodeComposition({ data, onChange, focusFieldKey, onFocusConsumed }: Props) {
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

      {/* ── Active Material ── */}
      <div ref={setRef('amFamily')} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {sectionHeader('Cathode Active Material')}

        <Field label="Family">
          <select value={data.amFamily} onChange={(e) => onChange({ amFamily: e.target.value, amType: '', amMaterial: '' })}>
            <option value="">Select a family</option>
            {AM_FAMILIES.map((f) => <option key={f}>{f}</option>)}
          </select>
        </Field>

        <div ref={setRef('amType')}>
          <DependentSelect
            label="Type" value={data.amType}
            options={AM_TYPES_BY_FAMILY[data.amFamily] ?? []}
            disabled={!data.amFamily} disabledHint="Select a family first"
            onChange={(v) => onChange({ amType: v, amMaterial: '' })}
          />
        </div>

        <div ref={setRef('amMaterial')}>
          <DependentSelect
            label="Material" value={data.amMaterial}
            options={AM_MATERIALS_BY_FAMILY_AND_TYPE[data.amFamily]?.[data.amType] ?? []}
            disabled={!data.amType} disabledHint="Select a type first"
            onChange={(v) => onChange({ amMaterial: v })}
          />
        </div>

        <Field label="CAM composition" unit="%">
          <input ref={setRef('amCompositionPct')} type="number" min={0} max={100} step="any" value={data.amCompositionPct}
            onChange={(e) => onChange({ amCompositionPct: e.target.value })} />
        </Field>
      </div>

      {/* ── Coating ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {sectionHeader('CAM Chemical Coating')}
        <Field label="Coating">
          <select ref={setRef('coating')} value={data.coating} onChange={(e) => onChange({ coating: e.target.value })}>
            <option value="">Select a coating</option>
            {COATINGS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
      </div>

      {/* ── Electrolyte ── */}
      <div ref={setRef('electrolyteFamily')} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {sectionHeader('Electrolyte')}

        <Field label="Family">
          <select
            value={data.electrolyteFamily}
            onChange={(e) => onChange({
              electrolyteFamily: e.target.value,
              electrolyteInorganicSubcategory: '',
              electrolyteInorganicMaterial: '',
              electrolyteOrganicSubcategory: '',
              electrolyteOrganicMaterial: '',
            })}
          >
            <option value="">Select a family</option>
            {ELECTROLYTE_FAMILIES.map((f) => <option key={f}>{f}</option>)}
          </select>
        </Field>

        <div ref={setRef('electrolyteInorganicSubcategory')}>
          <DependentSelect
            label="Inorganic subcategory" value={data.electrolyteInorganicSubcategory}
            options={ELECTROLYTE_INORGANIC_SUBCATEGORIES[data.electrolyteFamily] ?? []}
            disabled={!data.electrolyteFamily} disabledHint="Select a family first"
            onChange={(v) => onChange({ electrolyteInorganicSubcategory: v, electrolyteInorganicMaterial: '' })}
          />
        </div>

        <div ref={setRef('electrolyteInorganicMaterial')}>
          <DependentSelect
            label="Inorganic material" value={data.electrolyteInorganicMaterial}
            options={ELECTROLYTE_INORGANIC_MATERIALS[data.electrolyteFamily]?.[data.electrolyteInorganicSubcategory] ?? []}
            disabled={!data.electrolyteInorganicSubcategory} disabledHint="Select an inorganic subcategory first"
            onChange={(v) => onChange({ electrolyteInorganicMaterial: v })}
          />
        </div>

        <Field label="Weight" unit="%">
          <input ref={setRef('electrolyteInorganicWtPct')} type="number" min={0} max={100} step="any" value={data.electrolyteInorganicWtPct}
            onChange={(e) => onChange({ electrolyteInorganicWtPct: e.target.value })} placeholder="e.g. 80" />
        </Field>

        <div ref={setRef('electrolyteOrganicSubcategory')}>
          <DependentSelect
            label="Organic subcategory" value={data.electrolyteOrganicSubcategory}
            options={ELECTROLYTE_ORGANIC_SUBCATEGORIES[data.electrolyteFamily] ?? []}
            disabled={!data.electrolyteFamily} disabledHint="Select a family first"
            onChange={(v) => onChange({ electrolyteOrganicSubcategory: v, electrolyteOrganicMaterial: '' })}
          />
        </div>

        <div ref={setRef('electrolyteOrganicMaterial')}>
          <DependentSelect
            label="Organic material" value={data.electrolyteOrganicMaterial}
            options={ELECTROLYTE_ORGANIC_MATERIALS[data.electrolyteFamily]?.[data.electrolyteOrganicSubcategory] ?? []}
            disabled={!data.electrolyteOrganicSubcategory} disabledHint="Select an organic subcategory first"
            onChange={(v) => onChange({ electrolyteOrganicMaterial: v })}
          />
        </div>

        <Field label="Weight" unit="%">
          <input ref={setRef('electrolyteOrganicWtPct')} type="number" min={0} max={100} step="any" value={data.electrolyteOrganicWtPct}
            onChange={(e) => onChange({ electrolyteOrganicWtPct: e.target.value })} placeholder="e.g. 80" />
        </Field>
      </div>

      {/* ── Binder ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {sectionHeader('Binder')}
        <Field label="Binder">
          <select ref={setRef('binder')} value={data.binder} onChange={(e) => onChange({ binder: e.target.value })}>
            <option value="">Select a binder</option>
            {BINDERS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </Field>
        <Field label="Weight" unit="%">
          <input ref={setRef('binderWtPct')} type="number" min={0} max={100} step="any" value={data.binderWtPct}
            onChange={(e) => onChange({ binderWtPct: e.target.value })} placeholder="e.g. 80" />
        </Field>
      </div>

      {/* ── Ionic Salt ── */}
      <div ref={setRef('ionicSaltFamily')} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {sectionHeader('Ionic Salt')}
        <Field label="Family">
          <select value={data.ionicSaltFamily} onChange={(e) => onChange({ ionicSaltFamily: e.target.value, ionicSaltMaterial: '' })}>
            <option value="">Select a family</option>
            {IONIC_SALT_FAMILIES.map((f) => <option key={f}>{f}</option>)}
          </select>
        </Field>
        <div ref={setRef('ionicSaltMaterial')}>
          <DependentSelect
            label="Material" value={data.ionicSaltMaterial}
            options={IONIC_SALT_MATERIALS[data.ionicSaltFamily] ?? []}
            disabled={!data.ionicSaltFamily} disabledHint="Select a family first"
            onChange={(v) => onChange({ ionicSaltMaterial: v })}
          />
        </div>
        <Field label="Weight" unit="%">
          <input ref={setRef('ionicSaltWtPct')} type="number" min={0} max={100} step="any" value={data.ionicSaltWtPct}
            onChange={(e) => onChange({ ionicSaltWtPct: e.target.value })} placeholder="e.g. 80" />
        </Field>
      </div>

      {/* ── Additive ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {sectionHeader('Additive')}
        <Field label="Family">
          <select ref={setRef('additiveFamily')} value={data.additiveFamily} onChange={(e) => onChange({ additiveFamily: e.target.value })}>
            <option value="">Select a family</option>
            {ADDITIVE_FAMILIES.map((f) => <option key={f}>{f}</option>)}
          </select>
        </Field>
        <Field label="Material">
          <input ref={setRef('additiveMaterial')} type="text" value={data.additiveMaterial}
            onChange={(e) => onChange({ additiveMaterial: e.target.value })}
            placeholder="e.g. additive name or formula" />
        </Field>
        <Field label="Weight" unit="%">
          <input ref={setRef('additiveWtPct')} type="number" min={0} max={100} step="any" value={data.additiveWtPct}
            onChange={(e) => onChange({ additiveWtPct: e.target.value })} placeholder="e.g. 80" />
        </Field>
      </div>

      {/* ── Comments ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {sectionHeader('Comments')}
        <Field label="Comments" optional>
          <textarea ref={setRef('compositionComments')}
            value={data.compositionComments}
            onChange={(e) => onChange({ compositionComments: e.target.value })}
            placeholder="Any notes about this cathode composition…"
            style={{ minHeight: '80px' }}
          />
        </Field>
      </div>

    </div>
  )
}