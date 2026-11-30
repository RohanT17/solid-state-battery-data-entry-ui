import { useState, useCallback, useEffect } from 'react'
import type { AppState, AppScreen, Paper, BatterySection, FocusTarget } from '@/types'
import type { ValidationIssue } from '@/utils/validation'
import { validate } from '@/utils/validation'
import { emptyPaper, emptyBattery, duplicateBattery } from '@/utils/factories'
import { loadState, saveState, clearSavedState } from '@/utils/storage'

const initialState: AppState = {
  screen: 'papers',
  papers: [],
  batteries: [],
  activePaperId: null,
  validationIssues: [],
  lastValidated: null,
  focusTarget: null,
}

function maybeRevalidate(state: AppState): AppState {
  if (state.lastValidated === null) return state
  const issues = validate(state.papers, state.batteries)
  const prevMap = new Map(state.validationIssues.map((i) => [i.id, i]))
  const merged = issues.map((i) => {
    const prev = prevMap.get(i.id)
    if (!prev) return i
    return { ...i, resolved: prev.resolved, confirmedEmpty: prev.confirmedEmpty }
  })
  return { ...state, validationIssues: merged }
}

export function useAppState() {
  const [state, setState] = useState<AppState>(() => {
    const saved = loadState(initialState)
    return { ...initialState, ...saved }
  })

  useEffect(() => {
    saveState(state)
  }, [state])

  const setScreen = useCallback((screen: AppScreen) => {
    setState((s) => ({ ...s, screen }))
  }, [])

  const addPaper = useCallback(() => {
    const paper = emptyPaper()
    setState((s) => maybeRevalidate({ ...s, papers: [...s.papers, paper], activePaperId: paper.id }))
    return paper.id
  }, [])

  const updatePaper = useCallback((id: string, patch: Partial<Paper>) => {
    setState((s) => maybeRevalidate({ ...s, papers: s.papers.map((p) => p.id === id ? { ...p, ...patch } : p) }))
  }, [])

  const removePaper = useCallback((id: string) => {
    setState((s) => maybeRevalidate({
      ...s,
      papers: s.papers.filter((p) => p.id !== id),
      batteries: s.batteries.filter((b) => b.paperId !== id),
      activePaperId: s.activePaperId === id ? null : s.activePaperId,
    }))
  }, [])

  const setActivePaper = useCallback((id: string | null) => {
    setState((s) => ({ ...s, activePaperId: id }))
  }, [])

  const addBattery = useCallback((paperId: string) => {
    const battery = emptyBattery(paperId)
    setState((s) => maybeRevalidate({ ...s, batteries: [...s.batteries, battery] }))
    return battery.id
  }, [])

  const updateBattery = useCallback((id: string, section: BatterySection, patch: Record<string, string>) => {
    setState((s) => maybeRevalidate({
      ...s,
      batteries: s.batteries.map((b) => b.id === id ? { ...b, [section]: { ...b[section], ...patch } } : b),
    }))
  }, [])

  const updateBatteryField = useCallback((batteryId: string, fieldKey: string, value: string) => {
    const dotIndex = fieldKey.indexOf('.')
    if (dotIndex === -1) return
    const section = fieldKey.slice(0, dotIndex) as BatterySection
    const key = fieldKey.slice(dotIndex + 1)
    const validSections: BatterySection[] = ['anode', 'cathode', 'separator', 'assembly', 'measurement']
    if (!validSections.includes(section)) return
    setState((s) => maybeRevalidate({
      ...s,
      batteries: s.batteries.map((b) => {
        if (b.id !== batteryId) return b
        const sec = b[section] as unknown as Record<string, string>
        return { ...b, [section]: { ...sec, [key]: value } }
      }),
    }))
  }, [])

  const removeBattery = useCallback((id: string) => {
    setState((s) => maybeRevalidate({ ...s, batteries: s.batteries.filter((b) => b.id !== id) }))
  }, [])

  const dupeBattery = useCallback((id: string) => {
    setState((s) => {
      const src = s.batteries.find((b) => b.id === id)
      if (!src) return s
      return maybeRevalidate({ ...s, batteries: [...s.batteries, duplicateBattery(src)] })
    })
  }, [])

  const runValidation = useCallback(() => {
    setState((s) => {
      const issues = validate(s.papers, s.batteries)
      return { ...s, validationIssues: issues, lastValidated: new Date().toISOString() }
    })
  }, [])

  const resolveIssue = useCallback((issueId: string, value: string) => {
    setState((s) => ({
      ...s,
      validationIssues: s.validationIssues.map((i) => i.id === issueId ? { ...i, resolved: true, currentValue: value } : i),
    }))
  }, [])

  const confirmIssueEmpty = useCallback((issueId: string) => {
    setState((s) => ({
      ...s,
      validationIssues: s.validationIssues.map((i) => i.id === issueId ? { ...i, confirmedEmpty: true, resolved: true } : i),
    }))
  }, [])

  const setFocusTarget = useCallback((target: FocusTarget | null) => {
    setState((s) => ({ ...s, focusTarget: target }))
  }, [])

  const clearFocusTarget = useCallback(() => {
    setState((s) => ({ ...s, focusTarget: null }))
  }, [])

  const clearAll = useCallback(() => {
    clearSavedState()
    setState(initialState)
  }, [])

  return {
    state,
    setScreen,
    addPaper,
    updatePaper,
    removePaper,
    setActivePaper,
    addBattery,
    updateBattery,
    updateBatteryField,
    removeBattery,
    dupeBattery,
    runValidation,
    resolveIssue,
    confirmIssueEmpty,
    setFocusTarget,
    clearFocusTarget,
    clearAll,
  }
}