import { useState } from 'react'
import type { Paper, Battery } from '@/types'
import type { ValidationIssue } from '@/utils/validation'
import { buildCsvRows, exportCsv, copyRawCsv } from '@/utils/csv'
import { getDefaultForField } from '@/utils/defaults'
import { Button } from '@/components/UI'

interface Props {
  papers: Paper[]
  batteries: Battery[]
  issues: ValidationIssue[]
  lastValidated: string | null
  onValidate: () => void
  onResolveIssue: (issueId: string, value: string) => void
  onConfirmEmpty: (issueId: string) => void
  onApplyDefault: (issue: ValidationIssue) => void
  onGoToField: (issue: ValidationIssue) => void
  onClearAll: () => void
  onDownload: () => void
}

export function CsvPreview({
  papers,
  batteries,
  issues,
  lastValidated,
  onValidate,
  onResolveIssue,
  onConfirmEmpty,
  onApplyDefault,
  onGoToField,
  onClearAll,
  onDownload,
}: Props) {
  const [copied, setCopied] = useState(false)
  const [downloadedAt, setDownloadedAt] = useState<string | null>(null)

  const rows = buildCsvRows(papers, batteries)

  const handleCopy = () => {
    copyRawCsv(papers, batteries)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDownload = () => {
    exportCsv(papers, batteries)
    setDownloadedAt(new Date().toLocaleString())
    onDownload()
  }

  const unresolvedHardRequired = issues.filter((i) => i.kind === 'required' && !i.resolved)
  const unresolvedSoftRequired = issues.filter((i) => i.kind === 'softRequired' && !i.resolved)
  const unresolvedWtPct        = issues.filter((i) => i.kind === 'wtpct' && !i.resolved)
  const unresolvedOptional     = issues.filter((i) => i.kind === 'optional' && !i.resolved)

  const allClear = lastValidated !== null &&
    unresolvedHardRequired.length === 0 &&
    unresolvedSoftRequired.length === 0 &&
    unresolvedWtPct.length === 0 &&
    unresolvedOptional.length === 0

  const paperLabel = (issue: ValidationIssue) => {
    const paper = papers.find((p) => p.id === issue.paperId)
    return paper?.journal || `Paper #${papers.indexOf(paper!) + 1}` || 'Unknown paper'
  }

  const issueLabel = (issue: ValidationIssue) => {
    const pLabel = paperLabel(issue)
    if (issue.batteryIndex === -1) {
      return `${pLabel} → Paper → ${issue.fieldLabel}`
    }
    return `${pLabel} → Battery #${issue.batteryIndex + 1} → ${issue.section} → ${issue.fieldLabel}`
  }

  // Find the battery/paper for a given issue (for default lookup)
  const getBatteryForIssue = (issue: ValidationIssue) =>
    batteries.find((b) => b.id === issue.batteryId)

  const getPaperForIssue = (issue: ValidationIssue) =>
    papers.find((p) => p.id === issue.paperId)

  if (rows.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--text-3)' }}>
        <p style={{ fontSize: '1.1rem', marginBottom: '.5rem' }}>No data yet</p>
        <p style={{ fontSize: '.85rem' }}>Add at least one paper and one battery first.</p>
      </div>
    )
  }

  const columns = Object.keys(rows[0])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

      {/* ── Top bar ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <p style={{ fontSize: '.85rem', color: 'var(--text-3)' }}>
          {rows.length} {rows.length === 1 ? 'row' : 'rows'} · {columns.length} columns
          {lastValidated && (
            <span style={{ marginLeft: '10px', color: 'var(--text-3)' }}>
              · Last validated {new Date(lastValidated).toLocaleTimeString()}
            </span>
          )}
        </p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button variant="secondary" size="sm" onClick={handleCopy}>
            {copied ? '✓ Copied' : 'Copy raw CSV'}
          </Button>
          <Button variant="secondary" size="sm" onClick={onValidate}>
            Validate
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleDownload}
            disabled={!allClear}
            style={!allClear ? { opacity: 0.4, cursor: 'not-allowed' } : undefined}
          >
            Download CSV
          </Button>
        </div>
      </div>

      {/* ── Validation panel ── */}
      {lastValidated !== null && (
        <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>

          {/* Header */}
          <div style={{
            padding: '.75rem 1rem',
            background: allClear ? 'var(--success-light)' : 'var(--surface-2)',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <span style={{ fontWeight: 600, fontSize: '.875rem', color: allClear ? 'var(--success)' : 'var(--text)' }}>
              {allClear
                ? '✓ All issues resolved — ready to download'
                : [
                    unresolvedHardRequired.length > 0 && `${unresolvedHardRequired.length} must fix`,
                    unresolvedSoftRequired.length > 0 && `${unresolvedSoftRequired.length} soft required`,
                    unresolvedWtPct.length > 0        && `${unresolvedWtPct.length} wt% errors`,
                    unresolvedOptional.length > 0     && `${unresolvedOptional.length} optional to confirm`,
                  ].filter(Boolean).join(' · ')
              }
            </span>
            {allClear && (
              <Button variant="primary" size="sm" onClick={handleDownload}>
                Download CSV
              </Button>
            )}
          </div>

          {/* Section A — hard required */}
          {issues.filter((i) => i.kind === 'required').length > 0 && (
            <IssueSection
              title="Must fill — no default available"
              titleColor="var(--danger)"
              issues={issues.filter((i) => i.kind === 'required')}
              issueLabel={issueLabel}
              renderActions={(issue) => (
                !issue.resolved && (
                  <Button variant="secondary" size="sm" onClick={() => onGoToField(issue)}>
                    Go to field →
                  </Button>
                )
              )}
            />
          )}

          {/* Section B — soft required */}
          {issues.filter((i) => i.kind === 'softRequired').length > 0 && (
            <IssueSection
              title="Required — can use default if needed"
              titleColor="var(--warning)"
              issues={issues.filter((i) => i.kind === 'softRequired')}
              issueLabel={issueLabel}
              renderActions={(issue) => {
                if (issue.resolved) return null
                const battery = getBatteryForIssue(issue)
                const paper   = getPaperForIssue(issue)
                const defaultVal = battery && paper
                  ? getDefaultForField(issue.fieldKey, battery, paper)
                  : ''
                return (
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <Button variant="secondary" size="sm" onClick={() => onGoToField(issue)}>
                      Go to field →
                    </Button>
                    {defaultVal && (
                      <Button variant="ghost" size="sm" onClick={() => onApplyDefault(issue)}>
                        Use default: "{defaultVal}"
                      </Button>
                    )}
                  </div>
                )
              }}
            />
          )}

          {/* Section C — wt% errors */}
          {issues.filter((i) => i.kind === 'wtpct').length > 0 && (
            <IssueSection
              title="wt% errors — go back to fix"
              titleColor="var(--warning)"
              issues={issues.filter((i) => i.kind === 'wtpct')}
              issueLabel={issueLabel}
              renderActions={(issue) => (
                !issue.resolved && (
                  <Button variant="secondary" size="sm" onClick={() => onGoToField(issue)}>
                    Go to field →
                  </Button>
                )
              )}
            />
          )}

          {/* Section D — optional */}
          {issues.filter((i) => i.kind === 'optional').length > 0 && (
            <IssueSection
              title="Optional fields — confirm empty or go fill in"
              titleColor="var(--text-3)"
              issues={issues.filter((i) => i.kind === 'optional')}
              issueLabel={issueLabel}
              renderActions={(issue) => {
                if (issue.resolved) return null
                const battery = getBatteryForIssue(issue)
                const paper   = getPaperForIssue(issue)
                const defaultVal = battery && paper
                  ? getDefaultForField(issue.fieldKey, battery, paper)
                  : ''
                return (
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '.82rem', cursor: 'pointer' }}>
                      <input
                        type="checkbox"
                        style={{ width: 'auto' }}
                        onChange={(e) => { if (e.target.checked) onConfirmEmpty(issue.id) }}
                      />
                      {defaultVal ? `Leave empty (CSV will use "${defaultVal}")` : 'Leave empty'}
                    </label>
                    <Button variant="ghost" size="sm" onClick={() => onGoToField(issue)}>
                      Go to field →
                    </Button>
                  </div>
                )
              }}
            />
          )}
        </div>
      )}

      {/* ── Post-download actions ── */}
      {downloadedAt && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '.75rem 1rem',
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          flexWrap: 'wrap',
        }}>
          <span style={{ fontSize: '.82rem', color: 'var(--text-2)', flex: 1 }}>
            Downloaded {downloadedAt}
          </span>
          <Button variant="danger" size="sm" onClick={onClearAll}>
            Clear all data
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setDownloadedAt(null)}>
            Keep data
          </Button>
        </div>
      )}

      {/* ── CSV table ── */}
      <div style={{ overflowX: 'auto', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '.78rem', fontFamily: 'var(--font-mono)', minWidth: '900px' }}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th key={col} style={{
                  padding: '6px 10px',
                  background: 'var(--surface-2)',
                  color: 'var(--text-2)',
                  fontWeight: 600,
                  textAlign: 'left',
                  borderBottom: '1px solid var(--border)',
                  whiteSpace: 'nowrap',
                  position: 'sticky',
                  top: 0,
                }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, ri) => (
              <tr key={ri} style={{ background: ri % 2 === 0 ? 'var(--surface)' : 'var(--surface-2)' }}>
                {columns.map((col) => (
                  <td key={col} style={{
                    padding: '5px 10px',
                    borderBottom: '1px solid var(--border)',
                    color: row[col] ? 'var(--text)' : 'var(--text-3)',
                    whiteSpace: 'nowrap',
                    maxWidth: '220px',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                  title={row[col]}>
                    {row[col] || '—'}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p style={{ fontSize: '.78rem', color: 'var(--text-3)' }}>
        Empty cells export as blank. Hover a truncated cell to see its full value.
        Column headers and cell values in the CSV may differ from what is shown in the form — a field mapping reference will be added in a future update.
      </p>
    </div>
  )
}

// ── Shared issue section component ────────────────────────────────────────────

function IssueSection({
  title,
  titleColor,
  issues,
  issueLabel,
  renderActions,
}: {
  title: string
  titleColor: string
  issues: ValidationIssue[]
  issueLabel: (issue: ValidationIssue) => string
  renderActions: (issue: ValidationIssue) => React.ReactNode
}) {
  return (
    <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>
      <p style={{ fontSize: '.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', color: titleColor, marginBottom: '.75rem' }}>
        {title}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {issues.map((issue) => (
          <div key={issue.id} style={{
            display: 'flex', alignItems: 'center', gap: '10px', padding: '.5rem .75rem',
            background: issue.resolved ? 'var(--success-light)' : 'var(--surface)',
            border: '1px solid var(--border)', borderRadius: 'var(--radius)', flexWrap: 'wrap',
          }}>
            <span style={{ fontSize: '.85rem', color: issue.resolved ? 'var(--success)' : titleColor }}>
              {issue.resolved ? '✓' : '✗'}
            </span>
            <span style={{ fontSize: '.82rem', color: 'var(--text-2)', flex: 1 }}>
              {issueLabel(issue)}
            </span>
            {renderActions(issue)}
          </div>
        ))}
      </div>
    </div>
  )
}