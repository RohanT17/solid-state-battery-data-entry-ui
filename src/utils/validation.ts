import type { Paper, Battery, AnodeData, CathodeData, SeparatorData, AssemblyData, MeasurementData } from '@/types'
import { getDefaultForField } from '@/utils/defaults'

// ── Issue types ───────────────────────────────────────────────────────────────

export type IssueKind = 'required' | 'softRequired' | 'optional' | 'wtpct'

export interface ValidationIssue {
  id: string
  kind: IssueKind
  batteryIndex: number
  paperId: string
  batteryId: string
  section: string
  fieldKey: string
  fieldLabel: string
  currentValue: string
  resolved: boolean
  confirmedEmpty: boolean
}

// ── Field definitions ─────────────────────────────────────────────────────────

interface FieldDef {
  key: string
  label: string
  section: string
  optional?: boolean
}

const PAPER_FIELDS: FieldDef[] = [
  { key: 'journal',           label: 'Journal Name',          section: 'Paper' },
  { key: 'publicationDate',   label: 'Publication Date',      section: 'Paper' },
  { key: 'leadAuthor',        label: 'Lead Author',           section: 'Paper' },
  { key: 'ingestedBy',        label: 'Ingested By',           section: 'Paper' },
  { key: 'doi',               label: 'DOI',                   section: 'Paper' },
  { key: 'cycleLifeReported', label: 'Cycle Life Reported?',  section: 'Paper' },
  { key: 'rateTestReported',  label: 'Rate Test Reported?',   section: 'Paper' },
  { key: 'eisReported',       label: 'EIS Reported?',         section: 'Paper' },
  { key: 'otherTests',        label: 'Other Tests',           section: 'Paper', optional: true },
]

const ANODE_FIELDS: FieldDef[] = [
  { key: 'amFamily',                        label: 'AM Family',                     section: 'Anode Composition' },
  { key: 'amType',                          label: 'AM Type',                       section: 'Anode Composition' },
  { key: 'amMaterial',                      label: 'AM Material',                   section: 'Anode Composition' },
  { key: 'amCompositionPct',                label: 'AM Composition %',              section: 'Anode Composition' },
  { key: 'coating',                         label: 'Coating',                       section: 'Anode Composition' },
  { key: 'electrolyteFamily',               label: 'Electrolyte Family',            section: 'Anode Composition' },
  { key: 'electrolyteInorganicSubcategory', label: 'Inorganic Subcategory',         section: 'Anode Composition' },
  { key: 'electrolyteInorganicMaterial',    label: 'Inorganic Material',            section: 'Anode Composition' },
  { key: 'electrolyteInorganicWtPct',       label: 'Inorganic Electrolyte wt%',     section: 'Anode Composition' },
  { key: 'electrolyteOrganicSubcategory',   label: 'Organic Subcategory',           section: 'Anode Composition' },
  { key: 'electrolyteOrganicMaterial',      label: 'Organic Material',              section: 'Anode Composition' },
  { key: 'electrolyteOrganicWtPct',         label: 'Organic Electrolyte wt%',       section: 'Anode Composition' },
  { key: 'binder',                          label: 'Binder',                        section: 'Anode Composition' },
  { key: 'binderWtPct',                     label: 'Binder wt%',                    section: 'Anode Composition' },
  { key: 'ionicSaltFamily',                 label: 'Ionic Salt Family',             section: 'Anode Composition' },
  { key: 'ionicSaltMaterial',               label: 'Ionic Salt Material',           section: 'Anode Composition' },
  { key: 'ionicSaltWtPct',                  label: 'Ionic Salt wt%',                section: 'Anode Composition' },
  { key: 'additiveFamily',                  label: 'Additive Family',               section: 'Anode Composition' },
  { key: 'additiveMaterial',                label: 'Additive Material',             section: 'Anode Composition' },
  { key: 'additiveWtPct',                   label: 'Additive wt%',                  section: 'Anode Composition' },
  { key: 'compositionComments',             label: 'Composition Comments',          section: 'Anode Composition', optional: true },
  { key: 'activeMaterialPreparation',       label: 'Active Material Preparation',   section: 'Anode Layer' },
  { key: 'heatTreatmentTempC',              label: 'Heat Treatment Temp',           section: 'Anode Layer' },
  { key: 'anodeThicknessUm',                label: 'Anode Thickness',               section: 'Anode Layer' },
  { key: 'interlayerType',                  label: 'Interlayer Type',               section: 'Anode Layer' },
  { key: 'coatingPreparationMethod',        label: 'Coating Preparation Method',    section: 'Anode Layer' },
  { key: 'interlayerThicknessUm',           label: 'Interlayer Thickness',          section: 'Anode Layer' },
  { key: 'arealLoadingMgCm2',               label: 'Areal Loading',                 section: 'Anode Layer' },
  { key: 'layerAreaCm2',                    label: 'Layer Area',                    section: 'Anode Layer' },
  { key: 'initialTheoreticalArealCapacity', label: 'Initial Theoretical Areal Cap', section: 'Anode Layer' },
  { key: 'layerComments',                   label: 'Layer Comments',                section: 'Anode Layer', optional: true },
]

const CATHODE_FIELDS: FieldDef[] = [
  { key: 'amFamily',                        label: 'AM Family',                     section: 'Cathode Composition' },
  { key: 'amType',                          label: 'AM Type',                       section: 'Cathode Composition' },
  { key: 'amMaterial',                      label: 'AM Material',                   section: 'Cathode Composition' },
  { key: 'amCompositionPct',                label: 'CAM Composition %',             section: 'Cathode Composition' },
  { key: 'coating',                         label: 'Coating',                       section: 'Cathode Composition' },
  { key: 'electrolyteFamily',               label: 'Electrolyte Family',            section: 'Cathode Composition' },
  { key: 'electrolyteInorganicSubcategory', label: 'Inorganic Subcategory',         section: 'Cathode Composition' },
  { key: 'electrolyteInorganicMaterial',    label: 'Inorganic Material',            section: 'Cathode Composition' },
  { key: 'electrolyteInorganicWtPct',       label: 'Inorganic Electrolyte wt%',     section: 'Cathode Composition' },
  { key: 'electrolyteOrganicSubcategory',   label: 'Organic Subcategory',           section: 'Cathode Composition' },
  { key: 'electrolyteOrganicMaterial',      label: 'Organic Material',              section: 'Cathode Composition' },
  { key: 'electrolyteOrganicWtPct',         label: 'Organic Electrolyte wt%',       section: 'Cathode Composition' },
  { key: 'binder',                          label: 'Binder',                        section: 'Cathode Composition' },
  { key: 'binderWtPct',                     label: 'Binder wt%',                    section: 'Cathode Composition' },
  { key: 'ionicSaltFamily',                 label: 'Ionic Salt Family',             section: 'Cathode Composition' },
  { key: 'ionicSaltMaterial',               label: 'Ionic Salt Material',           section: 'Cathode Composition' },
  { key: 'ionicSaltWtPct',                  label: 'Ionic Salt wt%',                section: 'Cathode Composition' },
  { key: 'additiveFamily',                  label: 'Additive Family',               section: 'Cathode Composition' },
  { key: 'additiveMaterial',                label: 'Additive Material',             section: 'Cathode Composition' },
  { key: 'additiveWtPct',                   label: 'Additive wt%',                  section: 'Cathode Composition' },
  { key: 'compositionComments',             label: 'Composition Comments',          section: 'Cathode Composition', optional: true },
  { key: 'activeMaterialPreparation',       label: 'Active Material Preparation',   section: 'Cathode Layer' },
  { key: 'heatTreatmentTempC',              label: 'Heat Treatment Temp',           section: 'Cathode Layer' },
  { key: 'thicknessUm',                     label: 'Cathode Thickness',             section: 'Cathode Layer' },
  { key: 'interlayerType',                  label: 'Interlayer Type',               section: 'Cathode Layer' },
  { key: 'coatingPreparationMethod',        label: 'Coating Preparation Method',    section: 'Cathode Layer' },
  { key: 'interlayerThicknessUm',           label: 'Interlayer Thickness',          section: 'Cathode Layer' },
  { key: 'arealLoadingMgCm2',               label: 'Areal Loading',                 section: 'Cathode Layer' },
  { key: 'layerAreaCm2',                    label: 'Layer Area',                    section: 'Cathode Layer' },
  { key: 'initialTheoreticalArealCapacity', label: 'Initial Theoretical Areal Cap', section: 'Cathode Layer' },
  { key: 'layerComments',                   label: 'Layer Comments',                section: 'Cathode Layer', optional: true },
]

const SEPARATOR_FIELDS: FieldDef[] = [
  { key: 'preparationMethod',                  label: 'Preparation Method',         section: 'Separator Layer' },
  { key: 'heatTreatmentTempC',                 label: 'Heat Treatment Temp',        section: 'Separator Layer' },
  { key: 'pressPressureMpa',                   label: 'Press Pressure',             section: 'Separator Layer' },
  { key: 'thicknessUm',                        label: 'Thickness',                  section: 'Separator Layer' },
  { key: 'polishTreatment',                    label: 'Polish Treatment',           section: 'Separator Layer' },
  { key: 'finestPolishGritUm',                 label: 'Finest Polish Grit',         section: 'Separator Layer', optional: true },
  { key: 'sinteringTempC',                     label: 'Sintering Temp',             section: 'Separator Layer' },
  { key: 'sinteringTimeHrs',                   label: 'Sintering Time',             section: 'Separator Layer' },
  { key: 'areaCm2',                            label: 'Area',                       section: 'Separator Layer' },
  { key: 'conductivity25C',                    label: 'Conductivity at 25°C',       section: 'Separator Layer' },
  { key: 'surfaceRoughness',                   label: 'Surface Roughness',          section: 'Separator Layer', optional: true },
  { key: 'densityGCm3',                        label: 'Density',                    section: 'Separator Layer', optional: true },
  { key: 'layerComments',                      label: 'Layer Comments',             section: 'Separator Layer', optional: true },
  { key: 'electrolyteFamily',                  label: 'Electrolyte Family',         section: 'Separator Composition' },
  { key: 'electrolyteInorganicSubcategory',    label: 'Inorganic Subcategory',      section: 'Separator Composition' },
  { key: 'electrolyteInorganicMaterial',       label: 'Inorganic Material',         section: 'Separator Composition' },
  { key: 'electrolyteInorganicCompositionPct', label: 'Inorganic Composition %',    section: 'Separator Composition' },
  { key: 'electrolyteOrganicSubcategory',      label: 'Organic Subcategory',        section: 'Separator Composition' },
  { key: 'electrolyteOrganicMaterial',         label: 'Organic Material',           section: 'Separator Composition' },
  { key: 'electrolyteOrganicCompositionPct',   label: 'Organic Composition %',      section: 'Separator Composition' },
  { key: 'binder',                             label: 'Binder',                     section: 'Separator Composition' },
  { key: 'binderCompositionPct',               label: 'Binder Composition %',       section: 'Separator Composition' },
  { key: 'ionicSaltFamily',                    label: 'Ionic Salt Family',          section: 'Separator Composition' },
  { key: 'ionicSaltMaterial',                  label: 'Ionic Salt Material',        section: 'Separator Composition' },
  { key: 'ionicSaltCompositionPct',            label: 'Ionic Salt Composition %',   section: 'Separator Composition' },
  { key: 'compositionComments',                label: 'Composition Comments',       section: 'Separator Composition', optional: true },
]

const ASSEMBLY_FIELDS: FieldDef[] = [
  { key: 'cellCasingType',     label: 'Cell Casing Type',    section: 'Assembly' },
  { key: 'heatTreatmentTempC', label: 'Heat Treatment Temp', section: 'Assembly' },
  { key: 'appliedPressureMpa', label: 'Applied Pressure',    section: 'Assembly' },
  { key: 'comments',           label: 'Comments',            section: 'Assembly', optional: true },
]

const MEASUREMENT_FIELDS: FieldDef[] = [
  { key: 'temperatureC',                   label: 'Temperature',                    section: 'Conditions' },
  { key: 'mechanicalConditionMpa',          label: 'Mechanical Condition',          section: 'Conditions' },
  { key: 'conditionsComments',              label: 'Conditions Comments',           section: 'Conditions', optional: true },
  { key: 'clcChargeVoltageCutoff',          label: 'CLC Charge Voltage Cutoff',     section: 'Cycle Life Constant' },
  { key: 'clcDischargeVoltageCutoff',       label: 'CLC Discharge Voltage Cutoff',  section: 'Cycle Life Constant' },
  { key: 'clcChargingCurrentDensity',       label: 'CLC Charging Current Density',  section: 'Cycle Life Constant' },
  { key: 'clcConstantCurrentDensity',       label: 'CLC Constant Current Density',  section: 'Cycle Life Constant' },
  { key: 'clcArealCapacity',                label: 'CLC Areal Capacity',            section: 'Cycle Life Constant' },
  { key: 'clcCycleLife',                    label: 'CLC Cycle Life',                section: 'Cycle Life Constant' },
  { key: 'clcCycleLifeCriteria',            label: 'CLC Cycle Life Criteria',       section: 'Cycle Life Constant' },
  { key: 'clcTotalDischargeArealCapacity',  label: 'CLC Total Discharge Areal Cap', section: 'Cycle Life Constant' },
  { key: 'clcComments',                     label: 'CLC Comments',                  section: 'Cycle Life Constant', optional: true },
  { key: 'clvChargeVoltageCutoff',          label: 'CLV Charge Voltage Cutoff',     section: 'Cycle Life Variable' },
  { key: 'clvDischargeVoltageCutoff',       label: 'CLV Discharge Voltage Cutoff',  section: 'Cycle Life Variable' },
  { key: 'clvCycleLife',                    label: 'CLV Cycle Life',                section: 'Cycle Life Variable' },
  { key: 'clvCycleLifeCriteria',            label: 'CLV Cycle Life Criteria',       section: 'Cycle Life Variable' },
  { key: 'clvTotalArealCapacity',           label: 'CLV Total Areal Capacity',      section: 'Cycle Life Variable' },
  { key: 'clvComments',                     label: 'CLV Comments',                  section: 'Cycle Life Variable', optional: true },
]

// ── wt% keys ──────────────────────────────────────────────────────────────────

const ANODE_WT_PCT_KEYS: (keyof AnodeData)[] = [
  'amCompositionPct', 'electrolyteInorganicWtPct', 'electrolyteOrganicWtPct',
  'binderWtPct', 'ionicSaltWtPct', 'additiveWtPct',
]

const CATHODE_WT_PCT_KEYS: (keyof CathodeData)[] = [
  'amCompositionPct', 'electrolyteInorganicWtPct', 'electrolyteOrganicWtPct',
  'binderWtPct', 'ionicSaltWtPct', 'additiveWtPct',
]

const SEPARATOR_WT_PCT_KEYS: (keyof SeparatorData)[] = [
  'electrolyteInorganicCompositionPct', 'electrolyteOrganicCompositionPct',
  'binderCompositionPct', 'ionicSaltCompositionPct',
]

// ── Helpers ───────────────────────────────────────────────────────────────────

function checkWtPct(
  values: string[],
  batteryIndex: number,
  batteryId: string,
  paperId: string,
  section: string,
  issues: ValidationIssue[],
) {
  const filled = values.filter((v) => v.trim() !== '')
  for (const v of filled) {
    const n = Number(v)
    if (!Number.isFinite(n) || n < 0 || n > 100) {
      issues.push({
        id: `wtpct-range-${batteryId}-${section}`,
        kind: 'wtpct',
        batteryIndex,
        paperId,
        batteryId,
        section,
        fieldKey: '',
        fieldLabel: `wt% out of range (0–100) in ${section}`,
        currentValue: v,
        resolved: false,
        confirmedEmpty: false,
      })
      return
    }
  }
  if (filled.length > 0) {
    const sum = filled.reduce((acc, v) => acc + Number(v), 0)
    if (Math.abs(sum - 100) > 0.01) {
      issues.push({
        id: `wtpct-sum-${batteryId}-${section}`,
        kind: 'wtpct',
        batteryIndex,
        paperId,
        batteryId,
        section,
        fieldKey: '',
        fieldLabel: `wt% sum is ${sum.toFixed(2)}, must equal 100`,
        currentValue: String(sum),
        resolved: false,
        confirmedEmpty: false,
      })
    }
  }
}

function checkFields<T extends Record<string, unknown>>(
  obj: T,
  fields: FieldDef[],
  batteryIndex: number,
  batteryId: string,
  paperId: string,
  prefix: string,
  issues: ValidationIssue[],
  battery: Battery | null,
  paper: Paper | null,
) {
  for (const f of fields) {
    const val = String(obj[f.key] ?? '')
    if (val.trim() === '') {
      let kind: IssueKind
      if (f.optional) {
        kind = 'optional'
      } else {
        const fieldKey = `${prefix}.${f.key}`
        const hasDefault = battery && paper
          ? getDefaultForField(fieldKey, battery, paper) !== ''
          : false
        kind = hasDefault ? 'softRequired' : 'required'
      }
      issues.push({
        id: `${prefix}-${f.key}-${batteryId || paperId}`,
        kind,
        batteryIndex,
        paperId,
        batteryId,
        section: f.section,
        fieldKey: `${prefix}.${f.key}`,
        fieldLabel: f.label,
        currentValue: val,
        resolved: false,
        confirmedEmpty: false,
      })
    }
  }
}

// ── Main validate function ────────────────────────────────────────────────────

export function validate(papers: Paper[], batteries: Battery[]): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const paperMap = new Map(papers.map((p) => [p.id, p]))

  for (const paper of papers) {
    checkFields(paper as unknown as Record<string, unknown>, PAPER_FIELDS, -1, '', paper.id, 'paper', issues, null, paper)
  }

  for (let i = 0; i < batteries.length; i++) {
    const b = batteries[i]
    const paper = paperMap.get(b.paperId) ?? null
    const paperId = paper?.id ?? ''

    checkFields(b.anode       as unknown as Record<string, unknown>, ANODE_FIELDS,       i, b.id, paperId, 'anode',       issues, b, paper)
    checkFields(b.cathode     as unknown as Record<string, unknown>, CATHODE_FIELDS,     i, b.id, paperId, 'cathode',     issues, b, paper)
    checkFields(b.separator   as unknown as Record<string, unknown>, SEPARATOR_FIELDS,   i, b.id, paperId, 'separator',   issues, b, paper)
    checkFields(b.assembly    as unknown as Record<string, unknown>, ASSEMBLY_FIELDS,    i, b.id, paperId, 'assembly',    issues, b, paper)
    checkFields(b.measurement as unknown as Record<string, unknown>, MEASUREMENT_FIELDS, i, b.id, paperId, 'measurement', issues, b, paper)

    for (let r = 0; r < b.measurement.rateTests.length; r++) {
      const rt = b.measurement.rateTests[r]
      const rFields: FieldDef[] = [
        { key: 'chargeVoltageCutoff',                  label: 'Charge Voltage Cutoff',       section: `Rate Test ${r + 1}` },
        { key: 'dischargeVoltageCutoff',               label: 'Discharge Voltage Cutoff',    section: `Rate Test ${r + 1}` },
        { key: 'chargingCurrentDensity',               label: 'Charging Current Density',    section: `Rate Test ${r + 1}` },
        { key: 'dischargingCurrentDensity',            label: 'Discharging Current Density', section: `Rate Test ${r + 1}` },
        { key: 'numCyclesAtDischargingCurrentDensity', label: 'Num Cycles',                  section: `Rate Test ${r + 1}` },
        { key: 'dischargeCapacity',                    label: 'Discharge Capacity',          section: `Rate Test ${r + 1}` },
        { key: 'capacityRetentionPct',                 label: 'Capacity Retention %',        section: `Rate Test ${r + 1}` },
        { key: 'comments',                             label: 'Comments',                    section: `Rate Test ${r + 1}`, optional: true },
      ]
      checkFields(rt as unknown as Record<string, unknown>, rFields, i, b.id, paperId, `rateTest.${r}`, issues, b, paper)
    }

    checkWtPct(ANODE_WT_PCT_KEYS.map((k) => b.anode[k] as string),         i, b.id, paperId, 'Anode Composition',     issues)
    checkWtPct(CATHODE_WT_PCT_KEYS.map((k) => b.cathode[k] as string),     i, b.id, paperId, 'Cathode Composition',   issues)
    checkWtPct(SEPARATOR_WT_PCT_KEYS.map((k) => b.separator[k] as string), i, b.id, paperId, 'Separator Composition', issues)
  }

  return issues
}