import { useState, useEffect } from 'react'
import type { AnodeData } from '@/types'
import { AnodeLayer } from './AnodeLayer'
import { AnodeComposition } from './AnodeComposition'

// Anode composition fields
const COMPOSITION_KEYS = new Set([
  'amFamily','amType','amMaterial','amCompositionPct','coating',
  'electrolyteFamily','electrolyteInorganicSubcategory','electrolyteInorganicMaterial','electrolyteInorganicWtPct',
  'electrolyteOrganicSubcategory','electrolyteOrganicMaterial','electrolyteOrganicWtPct',
  'binder','binderWtPct','ionicSaltFamily','ionicSaltMaterial','ionicSaltWtPct',
  'additiveFamily','additiveMaterial','additiveWtPct','compositionComments',
])

interface Props {
  data: AnodeData
  onChange: (patch: Partial<AnodeData>) => void
  onNextMainTab: () => void
  onPrevMainTab: () => void
  prevMainTabLabel?: string
  startAtEnd: boolean
  focusFieldKey: string | null
  onFocusConsumed: () => void
}

type AnodeSubTab = 'composition' | 'layer'

const SUB_TABS: { key: AnodeSubTab; label: string }[] = [
  { key: 'composition', label: 'Composition' },
  { key: 'layer',       label: 'Layer Properties' },
]

export function AnodeTab({ data, onChange, onNextMainTab, onPrevMainTab, prevMainTabLabel, startAtEnd, focusFieldKey, onFocusConsumed }: Props) {
  const [activeSubTab, setActiveSubTab] = useState<AnodeSubTab>(startAtEnd ? 'layer' : 'composition')

  useEffect(() => {
    if (!focusFieldKey) return
    const fieldName = focusFieldKey.split('.')[1]
    if (!fieldName) return
    setActiveSubTab(COMPOSITION_KEYS.has(fieldName) ? 'composition' : 'layer')
  }, [focusFieldKey])

  const handleNext = () => { if (activeSubTab === 'composition') setActiveSubTab('layer'); else onNextMainTab() }
  const handleBack = () => { setActiveSubTab('composition') }
  const prevLabel = activeSubTab === 'composition' ? prevMainTabLabel : 'Composition'
  const handlePrev = activeSubTab === 'composition' ? onPrevMainTab : handleBack
  const nextLabel = activeSubTab === 'composition' ? 'Next: Layer Properties →' : 'Next: Separator →'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <nav aria-label="Anode subsections" style={{ display: 'flex', gap: '4px', borderBottom: '1px solid var(--border)' }}>
        {SUB_TABS.map(({ key, label }) => (
          <button key={key} type="button" onClick={() => setActiveSubTab(key)} aria-selected={activeSubTab === key}
            style={{ padding: '6px 12px', border: 0, borderBottom: activeSubTab === key ? '2px solid var(--accent)' : '2px solid transparent', background: 'transparent', color: activeSubTab === key ? 'var(--text)' : 'var(--text-3)', cursor: 'pointer', fontSize: '.85rem', fontWeight: activeSubTab === key ? 600 : 400 }}>
            {label}
          </button>
        ))}
      </nav>

      <div>
        {activeSubTab === 'composition'
          ? <AnodeComposition data={data} onChange={onChange} focusFieldKey={focusFieldKey} onFocusConsumed={onFocusConsumed} />
          : <AnodeLayer data={data} onChange={onChange} focusFieldKey={focusFieldKey} onFocusConsumed={onFocusConsumed} />
        }
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
        {prevLabel && (
          <button type="button" onClick={handlePrev} style={{ padding: '6px 14px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-2)', fontSize: '.875rem', cursor: 'pointer' }}>
            ← Prev: {prevLabel}
          </button>
        )}
        <button type="button" onClick={handleNext} style={{ marginLeft: 'auto', padding: '6px 14px', borderRadius: 'var(--radius)', border: '1px solid var(--border)', background: 'transparent', color: 'var(--text-2)', fontSize: '.875rem', cursor: 'pointer' }}>
          {nextLabel}
        </button>
      </div>
    </div>
  )
}