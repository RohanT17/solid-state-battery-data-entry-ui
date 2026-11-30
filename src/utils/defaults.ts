import type { Paper, Battery, AnodeData, CathodeData, SeparatorData, AssemblyData, MeasurementData } from '@/types'

// ── Unconditional defaults ────────────────────────────────────────────────────
// Applied when a field is empty regardless of any other field's value.
// Fill in the right-hand strings with the formal default value for each field.
// Leave as '' if there is truly no sensible default (field will stay empty).

const PAPER_DEFAULTS: Partial<Record<keyof Paper, string>> = {
  otherTests: '',           // e.g. 'None'
}

const ANODE_DEFAULTS: Partial<Record<keyof AnodeData, string>> = {
  // Composition
  compositionComments: '',  // e.g. 'Not reported'
  // Layer
  layerComments:       '',  // e.g. 'Not reported'
}

const CATHODE_DEFAULTS: Partial<Record<keyof CathodeData, string>> = {
  compositionComments: '',
  layerComments:       '',
}

const SEPARATOR_DEFAULTS: Partial<Record<keyof SeparatorData, string>> = {
  surfaceRoughness:    '',  // optional — e.g. 'Not reported'
  densityGCm3:         '',  // optional
  layerComments:       '',
  compositionComments: '',
}

const ASSEMBLY_DEFAULTS: Partial<Record<keyof AssemblyData, string>> = {
  comments: '',
}

const MEASUREMENT_DEFAULTS: Partial<Record<keyof MeasurementData, string>> = {
  conditionsComments: '',
  clcComments:        '',
  clvComments:        '',
}

// ── wt% defaults ──────────────────────────────────────────────────────────────
// All wt% fields default to '0' per spec.
// The validation sum check will catch if the total doesn't reach 100,
// prompting the user to adjust manually.

const ANODE_WT_PCT_DEFAULTS: Partial<Record<keyof AnodeData, string>> = {
  amCompositionPct:              '0',
  electrolyteInorganicWtPct:     '0',
  electrolyteOrganicWtPct:       '0',
  binderWtPct:                   '0',
  ionicSaltWtPct:                '0',
  additiveWtPct:                 '0',
}

const CATHODE_WT_PCT_DEFAULTS: Partial<Record<keyof CathodeData, string>> = {
  amCompositionPct:              '0',
  electrolyteInorganicWtPct:     '0',
  electrolyteOrganicWtPct:       '0',
  binderWtPct:                   '0',
  ionicSaltWtPct:                '0',
  additiveWtPct:                 '0',
}

const SEPARATOR_WT_PCT_DEFAULTS: Partial<Record<keyof SeparatorData, string>> = {
  electrolyteInorganicCompositionPct: '0',
  electrolyteOrganicCompositionPct:   '0',
  binderCompositionPct:               '0',
  ionicSaltCompositionPct:            '0',
}

// ── Conditional defaults ──────────────────────────────────────────────────────
// These run after unconditional defaults and can override them.
// Add cases here as needed — each function receives the full section data
// and returns a partial patch of fields → default values.

function anodeConditionalDefaults(anode: AnodeData): Partial<Record<keyof AnodeData, string>> {
  const patch: Partial<Record<keyof AnodeData, string>> = {}

  // Example pattern — fill in your own conditions:
  // if (anode.someField === 'SomeValue') {
  //   patch.dependentField = 'default for that case'
  // }

  return patch
}

function cathodeConditionalDefaults(cathode: CathodeData): Partial<Record<keyof CathodeData, string>> {
  const patch: Partial<Record<keyof CathodeData, string>> = {}

  // Fill in cathode conditional cases here

  return patch
}

function separatorConditionalDefaults(separator: SeparatorData): Partial<Record<keyof SeparatorData, string>> {
  const patch: Partial<Record<keyof SeparatorData, string>> = {}

  // If polish treatment is None, finest grit is not applicable
  if (separator.polishTreatment === 'None' || separator.polishTreatment === '') {
    if (separator.finestPolishGritUm === '') patch.finestPolishGritUm = '' // fill in default e.g. 'N/A'
  }

  return patch
}

function assemblyConditionalDefaults(_assembly: AssemblyData): Partial<Record<keyof AssemblyData, string>> {
  const patch: Partial<Record<keyof AssemblyData, string>> = {}

  // Fill in assembly conditional cases here

  return patch
}

function measurementConditionalDefaults(_measurement: MeasurementData): Partial<Record<keyof MeasurementData, string>> {
  const patch: Partial<Record<keyof MeasurementData, string>> = {}

  // Fill in measurement conditional cases here

  return patch
}

// ── Helper ────────────────────────────────────────────────────────────────────
// Applies a defaults map to a data object — only fills fields that are empty.

function applyDefaults<T extends Record<string, string>>(
  data: T,
  defaults: Partial<Record<keyof T, string>>,
): T {
  const result = { ...data }
  for (const [key, value] of Object.entries(defaults)) {
    if (value !== '' && (result[key as keyof T] as string) === '') {
      result[key as keyof T] = value as T[keyof T]
    }
  }
  return result
}

// ── Main export ───────────────────────────────────────────────────────────────
// Returns a new battery and paper with defaults applied to any empty fields.
// Does not mutate the originals.

export function applyAllDefaults(paper: Paper, battery: Battery): { paper: Paper; battery: Battery } {
  // Paper
  const newPaper = applyDefaults(paper as unknown as Record<string, string>, PAPER_DEFAULTS as Record<string, string>) as unknown as Paper

  // Anode — unconditional + wt% + conditional
  const anodeBase = applyDefaults(
    applyDefaults(battery.anode as unknown as Record<string, string>, ANODE_DEFAULTS as Record<string, string>),
    ANODE_WT_PCT_DEFAULTS as Record<string, string>,
  ) as unknown as AnodeData
  const newAnode = { ...anodeBase, ...anodeConditionalDefaults(anodeBase) }

  // Cathode
  const cathodeBase = applyDefaults(
    applyDefaults(battery.cathode as unknown as Record<string, string>, CATHODE_DEFAULTS as Record<string, string>),
    CATHODE_WT_PCT_DEFAULTS as Record<string, string>,
  ) as unknown as CathodeData
  const newCathode = { ...cathodeBase, ...cathodeConditionalDefaults(cathodeBase) }

  // Separator
  const separatorBase = applyDefaults(
    applyDefaults(battery.separator as unknown as Record<string, string>, SEPARATOR_DEFAULTS as Record<string, string>),
    SEPARATOR_WT_PCT_DEFAULTS as Record<string, string>,
  ) as unknown as SeparatorData
  const newSeparator = { ...separatorBase, ...separatorConditionalDefaults(separatorBase) }

  // Assembly
  const assemblyBase = applyDefaults(battery.assembly as unknown as Record<string, string>, ASSEMBLY_DEFAULTS as Record<string, string>) as unknown as AssemblyData
  const newAssembly = { ...assemblyBase, ...assemblyConditionalDefaults(assemblyBase) }

  // Measurement — extract rateTests first, apply defaults to scalar fields only
  const { rateTests, ...measScalars } = battery.measurement
  const measBase = applyDefaults(
    measScalars as unknown as Record<string, string>,
    MEASUREMENT_DEFAULTS as Record<string, string>,
  ) as unknown as Omit<MeasurementData, 'rateTests'>
  const newMeasurement: MeasurementData = {
    ...measBase,
    ...measurementConditionalDefaults({ ...measBase, rateTests }),
    rateTests,
  }

  return {
    paper: newPaper,
    battery: {
      ...battery,
      anode:       newAnode,
      cathode:     newCathode,
      separator:   newSeparator,
      assembly:    newAssembly,
      measurement: newMeasurement,
    },
  }
}

// ── Default value lookup (for validation UI display) ─────────────────────────
// Given a fieldKey (dot-path e.g. 'anode.binderWtPct'), returns the default
// value that would be applied, or '' if none defined.

export function getDefaultForField(fieldKey: string, battery: Battery, paper: Paper): string {
  const { paper: dp, battery: db } = applyAllDefaults(paper, battery)
  const [section, ...rest] = fieldKey.split('.')
  const key = rest.join('.')

  switch (section) {
    case 'paper':       return (dp as unknown as Record<string, string>)[key] ?? ''
    case 'anode':       return (db.anode as unknown as Record<string, string>)[key] ?? ''
    case 'cathode':     return (db.cathode as unknown as Record<string, string>)[key] ?? ''
    case 'separator':   return (db.separator as unknown as Record<string, string>)[key] ?? ''
    case 'assembly':    return (db.assembly as unknown as Record<string, string>)[key] ?? ''
    case 'measurement': {
      const { rateTests: _, ...measScalars } = db.measurement
      return (measScalars as unknown as Record<string, string>)[key] ?? ''
    }
    default:            return ''
  }
}