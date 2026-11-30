import React, { useState, useEffect, useRef, useCallback } from 'react'
import type { Paper } from '@/types'
import { Field, FormGrid, Button, Divider } from '@/components/UI'

interface PaperFormProps {
  paper: Paper
  onChange: (patch: Partial<Paper>) => void
  onSave: () => void
  onCancel?: () => void
  focusFieldKey?: string | null
  onFocusConsumed?: () => void
}

type YesNo = 'Yes' | 'No' | ''

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const CURRENT_YEAR = new Date().getFullYear()
const YEARS = Array.from({ length: CURRENT_YEAR - 2014 }, (_, i) => CURRENT_YEAR - i)

// Maps paper fieldKey suffix → ref key
const FIELD_REF_KEYS: Record<string, string> = {
  'paper.journal':           'journal',
  'paper.publicationDate':   'publicationDate',
  'paper.leadAuthor':        'leadAuthor',
  'paper.ingestedBy':        'ingestedBy',
  'paper.doi':               'doi',
  'paper.cycleLifeReported': 'cycleLifeReported',
  'paper.rateTestReported':  'rateTestReported',
  'paper.eisReported':       'eisReported',
  'paper.otherTests':        'otherTests',
}

function MonthYearPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [month, setMonth] = useState(() => value ? value.split('-')[0] : '')
  const [year, setYear]   = useState(() => value ? value.split('-')[1] : '')

  useEffect(() => { if (!value) { setMonth(''); setYear('') } }, [value])

  const handleMonth = (m: string) => { setMonth(m); if (m && year) onChange(`${m}-${year}`); else onChange('') }
  const handleYear  = (y: string) => { setYear(y);  if (month && y) onChange(`${month}-${y}`); else onChange('') }

  return (
    <div style={{ display: 'flex', gap: '8px' }}>
      <select value={month} onChange={(e) => handleMonth(e.target.value)} style={{ flex: 1 }}>
        <option value="">Month</option>
        {MONTHS.map((m) => <option key={m} value={m}>{m}</option>)}
      </select>
      <select value={year} onChange={(e) => handleYear(e.target.value)} style={{ flex: 1 }}>
        <option value="">Year</option>
        {YEARS.map((y) => <option key={y} value={String(y).slice(2)}>{y}</option>)}
      </select>
    </div>
  )
}

function RadioYesNo({ label, value, onChange }: { label: string; value: YesNo; onChange: (v: YesNo) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      <span style={{ fontSize: '.78rem', fontWeight: 500, color: 'var(--text-2)', display: 'flex', gap: '4px', alignItems: 'baseline' }}>
        {label}
        <span style={{ color: 'var(--danger, #c0392b)', fontWeight: 700 }}>*</span>
      </span>
      <div style={{ display: 'flex', gap: '1.25rem', paddingTop: '4px' }}>
        {(['Yes', 'No'] as const).map((opt) => (
          <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '.875rem', color: 'var(--text)', cursor: 'pointer' }}>
            <input type="radio" name={label} value={opt} checked={value === opt} onChange={() => onChange(opt)} style={{ width: 'auto', accentColor: 'var(--accent)' }} />
            {opt}
          </label>
        ))}
      </div>
    </div>
  )
}

// Scroll element into view centered, then flash red border
function flashElement(el: HTMLElement) {
  el.scrollIntoView({ behavior: 'smooth', block: 'center' })
  const original = el.style.outline
  el.style.outline = '2px solid var(--danger, #c0392b)'
  el.style.outlineOffset = '2px'
  setTimeout(() => {
    el.style.outline = original
    el.style.outlineOffset = ''
  }, 2000)
}

export function PaperForm({ paper, onChange, onSave, onCancel, focusFieldKey, onFocusConsumed }: PaperFormProps) {
  const refs = useRef<Record<string, HTMLElement | null>>({})

  const setRef = (key: string) => (el: HTMLElement | null) => { refs.current[key] = el }

  const set = (field: keyof Paper) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange({ [field]: e.target.value })

  useEffect(() => {
    if (!focusFieldKey) return
    const refKey = FIELD_REF_KEYS[focusFieldKey]
    if (!refKey) return
    // Small delay to allow Collapsible to open
    const t = setTimeout(() => {
      const el = refs.current[refKey]
      if (el) {
        flashElement(el)
        onFocusConsumed?.()
      }
    }, 150)
    return () => clearTimeout(t)
  }, [focusFieldKey])

  return (
    <div style={{ padding: '1rem 1.1rem', display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <FormGrid cols={2}>

        <Field label="Journal Name">
          <input ref={setRef('journal')} type="text" value={paper.journal} onChange={set('journal')} placeholder="e.g. Nature Energy" />
        </Field>

        <Field label="Publication Date">
          <div ref={setRef('publicationDate')}>
            <MonthYearPicker value={paper.publicationDate} onChange={(v) => onChange({ publicationDate: v })} />
          </div>
        </Field>

        <Field label="Lead Author Name">
          <input ref={setRef('leadAuthor')} type="text" value={paper.leadAuthor} onChange={set('leadAuthor')} placeholder="e.g. Zhang, L." />
        </Field>

        <Field label="Ingested By">
          <input ref={setRef('ingestedBy')} type="text" value={paper.ingestedBy} onChange={set('ingestedBy')} placeholder="Your name" />
        </Field>

        <Field label="DOI" style={{ gridColumn: 'span 2' }}>
          <input ref={setRef('doi')} type="text" value={paper.doi} onChange={set('doi')} placeholder="10.____/___" />
        </Field>

        <div ref={setRef('cycleLifeReported')} style={{ gridColumn: 'span 2', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
          <RadioYesNo label="Cycle Life Reported?" value={paper.cycleLifeReported} onChange={(v) => onChange({ cycleLifeReported: v })} />
          <div ref={setRef('rateTestReported')}>
            <RadioYesNo label="Rate Test Reported?" value={paper.rateTestReported} onChange={(v) => onChange({ rateTestReported: v })} />
          </div>
          <div ref={setRef('eisReported')}>
            <RadioYesNo label="EIS Reported?" value={paper.eisReported} onChange={(v) => onChange({ eisReported: v })} />
          </div>
        </div>

        <Field label="Other Tests" optional style={{ gridColumn: 'span 2' }}>
          <input ref={setRef('otherTests')} type="text" value={paper.otherTests} onChange={set('otherTests')} placeholder="e.g. GITT, XRD, SEM post-cycling" />
        </Field>

      </FormGrid>

      <Divider />

      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
        {onCancel && <Button variant="ghost" onClick={onCancel}>Cancel</Button>}
        <Button variant="primary" onClick={onSave}>Save &amp; add batteries →</Button>
      </div>
    </div>
  )
}