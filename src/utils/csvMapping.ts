// ── Column header mapping ─────────────────────────────────────────────────────
// Left side: internal CSV key (from csv.ts flatten)
// Right side: formal column header to appear in the downloaded CSV

export const COLUMN_HEADERS: Record<string, string> = {
  // Paper
  journal:              'Journal_Name',
  pub_date:             'Publication_date',
  lead_author:          'Lead_Author',
  ingested_by:          'Ingested_By',
  doi:                  'DOI',
  cycle_life_reported:  'Cycle_life_B',
  rate_test_reported:   'Rate_Test_B',
  eis_reported:         'EIS',
  other_tests:          'OtherTests',

  // Anode — Composition
  anode_am_family:                          '',
  anode_am_type:                            '',
  anode_am_material:                        '',
  anode_am_composition_pct:                 '',
  anode_coating:                            '',
  anode_electrolyte_family:                 '',
  anode_electrolyte_inorganic_subcategory:  '',
  anode_electrolyte_inorganic_material:     '',
  anode_electrolyte_inorganic_wt_pct:       '',
  anode_electrolyte_organic_subcategory:    '',
  anode_electrolyte_organic_material:       '',
  anode_electrolyte_organic_wt_pct:         '',
  anode_binder:                             '',
  anode_binder_wt_pct:                      '',
  anode_ionic_salt_family:                  '',
  anode_ionic_salt_material:                '',
  anode_ionic_salt_wt_pct:                  '',
  anode_additive_family:                    '',
  anode_additive_material:                  '',
  anode_additive_wt_pct:                    '',
  anode_composition_comments:               '',

  // Anode — Layer
  anode_active_material_preparation:        '',
  anode_heat_treatment_temp_c:              '',
  anode_thickness_um:                       '',
  anode_interlayer_type:                    '',
  anode_coating_preparation_method:         '',
  anode_interlayer_thickness_um:            '',
  anode_areal_loading_mg_cm2:               '',
  anode_layer_area_cm2:                     '',
  anode_initial_theoretical_areal_capacity: '',
  anode_layer_comments:                     '',

  // Cathode — Composition
  cathode_am_family:                          '',
  cathode_am_type:                            '',
  cathode_am_material:                        '',
  cathode_am_composition_pct:                 '',
  cathode_coating:                            '',
  cathode_electrolyte_family:                 '',
  cathode_electrolyte_inorganic_subcategory:  '',
  cathode_electrolyte_inorganic_material:     '',
  cathode_electrolyte_inorganic_wt_pct:       '',
  cathode_electrolyte_organic_subcategory:    '',
  cathode_electrolyte_organic_material:       '',
  cathode_electrolyte_organic_wt_pct:         '',
  cathode_binder:                             '',
  cathode_binder_wt_pct:                      '',
  cathode_ionic_salt_family:                  '',
  cathode_ionic_salt_material:                '',
  cathode_ionic_salt_wt_pct:                  '',
  cathode_additive_family:                    '',
  cathode_additive_material:                  '',
  cathode_additive_wt_pct:                    '',
  cathode_composition_comments:               '',

  // Cathode — Layer
  cathode_active_material_preparation:        '',
  cathode_heat_treatment_temp_c:              '',
  cathode_thickness_um:                       '',
  cathode_interlayer_type:                    '',
  cathode_coating_preparation_method:         '',
  cathode_interlayer_thickness_um:            '',
  cathode_areal_loading_mg_cm2:               '',
  cathode_layer_area_cm2:                     '',
  cathode_initial_theoretical_areal_capacity: '',
  cathode_layer_comments:                     '',

  // Separator — Layer
  separator_preparation_method:               '',
  separator_heat_treatment_temp_c:            '',
  separator_press_pressure_mpa:               '',
  separator_thickness_um:                     '',
  separator_polish_treatment:                 '',
  separator_finest_polish_grit_um:            '',
  separator_sintering_temp_c:                 '',
  separator_sintering_time_hrs:               '',
  separator_area_cm2:                         '',
  separator_conductivity_25c:                 '',
  separator_surface_roughness:                '',
  separator_density_g_cm3:                    '',
  separator_layer_comments:                   '',

  // Separator — Composition
  separator_electrolyte_family:                    '',
  separator_electrolyte_inorganic_subcategory:     '',
  separator_electrolyte_inorganic_material:        '',
  separator_electrolyte_inorganic_composition_pct: '',
  separator_electrolyte_organic_subcategory:       '',
  separator_electrolyte_organic_material:          '',
  separator_electrolyte_organic_composition_pct:   '',
  separator_binder:                                '',
  separator_binder_composition_pct:                '',
  separator_ionic_salt_family:                     '',
  separator_ionic_salt_material:                   '',
  separator_ionic_salt_composition_pct:            '',
  separator_composition_comments:                  '',

  // Assembly
  cell_casing_type:               '',
  assembly_heat_treatment_temp_c: '',
  assembly_applied_pressure_mpa:  '',
  assembly_comments:              '',

  // Measurement — Conditions
  measurement_temperature_c:            '',
  measurement_mechanical_condition_mpa: '',
  measurement_conditions_comments:      '',

  // Measurement — Cycle Life Constant
  clc_charge_voltage_cutoff:          '',
  clc_discharge_voltage_cutoff:       '',
  clc_charging_current_density:       '',
  clc_constant_current_density:       '',
  clc_areal_capacity:                 '',
  clc_cycle_life:                     '',
  clc_cycle_life_criteria:            '',
  clc_total_discharge_areal_capacity: '',
  clc_comments:                       '',

  // Measurement — Cycle Life Variable
  clv_charge_voltage_cutoff:    '',
  clv_discharge_voltage_cutoff: '',
  clv_cycle_life:               '',
  clv_cycle_life_criteria:      '',
  clv_total_areal_capacity:     '',
  clv_comments:                 '',

  // Rate tests — pattern applies to rate_test_1_ through rate_test_8_
  // These are generated dynamically; labels follow the same suffix pattern
  rate_test_charge_voltage_cutoff:             't1',
  rate_test_discharge_voltage_cutoff:          't2',
  rate_test_charging_current_density:          't3',
  rate_test_discharging_current_density:       't4',
  rate_test_num_cycles_at_discharging_current: 't5',
  rate_test_discharge_capacity:                't6',
  rate_test_capacity_retention_pct:            't7',
  rate_test_comments:                          't8',
}

// ── Cell value mapping ────────────────────────────────────────────────────────
// Maps UI display values to formal CSV values.
// Keys are the internal values stored in state (what the dropdowns save).
// Values are what appear in the downloaded CSV.
// Fields not listed here pass through unchanged.

export const CELL_VALUES: Record<string, string> = {
  // Yes / No
  'Yes': '',
  'No':  '',

  // Anode AM families
  'Li': '',
  'Na': '',

  // Anode AM types — Li
  'Carbon':                '',
  'Silicon':               '',
  'Metal Oxide':           '',
  'Metal and Metal Alloy': '',
  'Li Free':               '',

  // Anode AM types — Na
  'Na Free': '',

  // Anode AM materials
  'Graphite':             '',
  'Graphene Oxide':       '',
  'Non-graphitic carbon': '',
  'Hard Carbon':          '',
  'Carbon-Silicon':       '',
  'Amorphous Silicon':    '',
  'Crystalline Silicon':  '',
  'SiOx':                 '',
  'SiNx':                 '',
  'LTO':                  '',
  'Li Metal':             '',
  'Li-In Alloy':          '',
  'Li-Sb Alloy':          '',
  'Li-Al Alloy':          '',
  'Li-Mg Alloy':          '',
  'Li-Zn Alloy':          '',
  'Na Metal':             '',
  'Na9Sn4':               '',
  'Na15Sn4':              '',
  'Na2Sn':                '',
  'Other Na-Sn':          '',

  // Coatings
  'Polymer':              '',
  'Metal':                '',
  'Phosphorous Nitrides': '',
  'Sulfide Based':        '',
  'Other-interlayer':     '',
  'None':                 '',

  // Electrolyte inorganic subcategories
  'LISICON Type':    '',
  'Argyrodite':      '',
  'NASICON Type':    '',
  'Nitride':         '',
  'Hydride':         '',
  'Perovskite':      '',
  'Garnet':          '',
  'Sulfide':         '',
  'Anti-Perovskite': '',
  'Halide':          '',
  'LiPON':           '',
  'Inorganic Crystalline': '',

  // Electrolyte inorganic materials — LISICON
  'LiSiPO':            '',
  'Li3PS4':            '',
  'LiSiPS':            '',
  'LiGePS':            '',
  'Li14Zn(GeO4)4':     '',

  // Argyrodite
  'Li6PS5Br':  '',
  'Li6PS5Cl':  '',
  'Li2PS6':    '',
  'Li6PS5I':   '',
  'Li6PO5Cl':  '',

  // NASICON
  'LATP (Including Doped)':  '',
  'LTP (Including Doped)':   '',
  'LiGeP (Including Doped)': '',
  'LHFP (Including Doped)':  '',
  'LZP (Including Doped)':   '',
  'LAGP':                    '',

  // Nitride
  'Li3N':    '',
  'Li2PN4':  '',
  'LiSi2N3': '',
  'LiPN2':   '',

  // Hydride
  'Li2NH':       '',
  'Li3(NH2)2I':  '',
  'LiBH4':       '',
  'LiAlH4':      '',

  // Perovskite
  'LiLaTiO2':        '',
  'LiSr2Ti2NbO9':    '',
  'LLTAO':           '',
  'LiNdTiO':         '',
  'Li3xLa2/3-xTiO3': '',

  // Garnet
  'LLZO (Including Doped) - Tetragonal': '',
  'LLZO (Including Doped) - Cubic':      '',
  'Li5La3Ta2O12':                        '',
  'Li5La3Nb2O12':                        '',
  'Li6BaLa2Ta2O12':                      '',

  // Sulfide
  'X:Li2S-Y:PS5': '',
  'LGPS':         '',
  'Li4GeS4':      '',

  // Anti-Perovskite
  'Li3OCl':    '',
  'Li3O(ClBr)':'',
  'Li3OBr':    '',
  'LiBaClO':   '',
  'LiMgClO':   '',
  'LiCaClO':   '',

  // Halide
  'LiF–YF3':           '',
  'LiF–ScF3':          '',
  'Li3YCl6':           '',
  'Li2.5Y0.5Zr0.5Cl6': '',
  'Li3ErCl6':          '',
  'Li3YbCl6':          '',
  'Li3YBr6':           '',
  'Li3ScCl6':          '',
  'Li3ScBr6':          '',
  'Li3ErI6':           '',
  'Li3ScI6':           '',
  'Li3YI6':            '',
  'Li3LaI6':           '',
  'LiYCl3':            '',
  'LiICl3':            '',
  'Li3InCl6':          '',

  // LiPON
  'Li3PO4 (Including Doped)': '',
  'Li3PO4-2Li2O':             '',

  // Na inorganic
  'Na-β″-Al2O3 (Including Additives)':  '',
  'Na-β\'-Al2O3 (Including Additives)': '',
  'NBA - Other':                         '',
  'NZSP (NASICON - Including Doped)':    '',
  'NYZC':  '',
  'NBH':   '',
  'Na3PS4 - cubic':  '',
  'Na3SbS4':         '',
  'Na3PS4':          '',
  'Na11Sn2PS12':     '',
  'NPSO':            '',

  // Electrolyte organic subcategories
  'Single Polymer':      '',
  'Polymer Blend':       '',
  'Organic Electrolytes':'',
  'Organic Electrolyte': '',

  // Organic materials
  'PEO-Based':              '',
  'Mxene-Based':            '',
  'PEGDA-Based':            '',
  'PAN-Based':              '',
  '1,3 Dioxolane-Based':    '',
  'PBA-Based':              '',
  'PVDF-Based':             '',
  'PEG-Based':              '',
  'PTFE-Based':             '',
  'PEGDA or PEGDMA - Based':'',
  'Succinonitrile':         '',

  // Binders
  'MEEP-Based':           '',
  'PO-Based':             '',
  'PSi-Based':            '',
  'PPG-Based':            '',
  'PVA-Based':            '',
  'PVP-Based':            '',
  'PTMC-Based':           '',
  'PTFO-Based':           '',
  'SBR-Based':            '',
  'Cellulose-Based':      '',
  'PPC-Based':            '',
  'PVB-Based':            '',
  'PEGDA or PEGDMA-Based':'',

  // Ionic salt families / materials
  'LiTFSi':    '',
  'LiPF6':     '',
  'LiCl04':    '',
  'LiBF6':     '',
  'LiCF3SO3':  '',
  'LiF':       '',
  'LiFSI':     '',
  'NaPF6':     '',
  'NaClO4':    '',
  'NaTFSi':    '',
  'NaFSi':     '',
  'NaFNFSI':   '',
  'NaBr':      '',
  'NaPCPI':    '',
  'NaTCP':     '',
  'NaTIM':     '',
  'NaCF3SO3':  '',
  'NaCl':      '',

  // Additive families
  'Carbon Nitride': '',
  'Li3BO3':         '',
  'Carbon Black':   '',
  'Carbon (other)': '',
  'Metal Alloy':    '',

  // Layer preparation methods
  'Sol-Gel':         '',
  'CVD':             '',
  'ALD':             '',
  'Plating':         '',
  'Sputtering':      '',
  'Spray Pyrolysis': '',
  'Evaporation':     '',
  'Press':           '',
  'Sol gel':         '',
  'Doctor Blade':    '',

  // Interlayer types (same list as coatings, already covered above)

  // Coating preparation methods
  'Wet Chemical':              '',
  'Spray Coating':             '',
  'PLD':                       '',
  'Spark Plasma Sintered':     '',
  'No Active Material Coating':'',

  // Cathode AM families / types / materials
  'Sulfur':                '',
  'Transition Metal Oxide':'',
  'Phosphate':             '',
  'Silicates':             '',
  'Borates':               '',
  'Fluorophosphates':      '',
  'Fluorosulphates':       '',
  'Phosphate Fluoro':      '',
  'Organic Metallic':      '',

  'Li2S':                      '',
  'Sulfur (Elemental)':         '',
  'SPAN':                       '',
  'LMnO':                       '',
  'NMC111':                     '',
  'NMC811':                     '',
  'NMC622':                     '',
  'NMC523':                     '',
  'LCO':                        '',
  'NCA':                        '',
  'LMnNiO':                     '',
  'LNO':                        '',
  'LVO':                        '',
  'NMC Other':                  '',
  'LiFePO4':                    '',
  'LiMnPO4':                    '',
  'LiCoPO4':                    '',
  'LiNiPO4':                    '',
  'LiVPO4':                     '',
  'Li2FeSiO4':                  '',
  'Li2MnSiO4':                  '',
  'Li2CoSiO4':                  '',
  'LiFeBO3':                    '',
  'LiCoBO3':                    '',
  'LiMnBO3':                    '',
  'Li(Na)VPO4F':                '',
  'Na3V2(PO4)2F3':              '',
  'Li5V(PO4)2F2':               '',
  'Li(Na)2FePO4F':              '',
  'Li(Na)2MnPO4F':              '',
  'Li(Na)2CoPO4F':              '',
  'Li(Na)2NiPO4F':              '',
  'LiFeSO4F':                   '',
  'LiMSO4F (M = Co, Ni)':       '',
  'LiMnSO4F':                   '',
  'Na2S':                       '',
  'S':                          '',
  'FeS2':                       '',
  'NaCrO2':                     '',
  'NaCoO2':                     '',
  'NaTiO2':                     '',
  'NaV2O5':                     '',
  'NaVO2':                      '',
  'NaMnO2':                     '',
  'NaMnNiO':                    '',
  'NaFePO4':                    '',
  'NaMnPO4':                    '',
  'NaTi2(PO4)3':                '',
  'Na3V2O2(PO4)2F':             '',
  'Na2V3(PO4)3':                '',
  'Na2Fe(CN)6 (Including Doped)':'',
  'Pyrene Tetraone':             '',

  // Separator preparation methods
  'Spin Coating': '',

  // Separator polish treatments
  'Wet':                '',
  'Dry':                '',
  'Mixed (Wet + Dry)':  '',

  // Assembly
  'Coin':       '',
  'Pouch':      '',
  'Split Cell': '',

  // Cycle life criteria
  'Failure':                '',
  '80% capacity retention': '',
  'End of graph':           '',

  // Generic
  'Other': '',
}

// ── Apply mapping to a flattened row ─────────────────────────────────────────
// Renames keys using COLUMN_HEADERS and remaps values using CELL_VALUES.
// Any key or value not found in the maps passes through unchanged.

export function applyMapping(row: Record<string, string>): Record<string, string> {
  const result: Record<string, string> = {}

  for (const [key, value] of Object.entries(row)) {
    // Rename the column header
    // Rate test columns are numbered (rate_test_1_charge_voltage_cutoff etc.)
    // Strip the number to find the template key, then re-add it
    const rateTestMatch = key.match(/^(rate_test_)\d+(_(.+))$/)
    const formalHeader = rateTestMatch
      ? (() => {
          const suffix = rateTestMatch[3]
          const templateKey = `rate_test_${suffix}`
          const formalSuffix = COLUMN_HEADERS[templateKey] ?? suffix
          const num = key.match(/rate_test_(\d+)_/)?.[1] ?? ''
          return `Rate Test ${num} ${formalSuffix}`
        })()
      : (COLUMN_HEADERS[key] || key)

    // Remap the cell value
    const formalValue = value !== '' ? (CELL_VALUES[value] ?? value) : value

    result[formalHeader] = formalValue
  }

  return result
}