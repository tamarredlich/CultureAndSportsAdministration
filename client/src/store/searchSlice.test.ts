import { describe, expect, it } from 'vitest'
import { approvedNonProfitsQuery } from '../test/fixtures'
import {
  filtersChanged,
  filtersReset,
  initialSearchState,
  naturalLanguageFiltersApplied,
  savedQueryApplied,
  searchReducer,
  searchSubmitted,
} from './searchSlice'

describe('searchSlice', () => {
  it('changes only the draft filters until the search is submitted', () => {
    const changed = searchReducer(initialSearchState, filtersChanged({ domain: 'Sports' }))
    expect(changed.draftFilters).toEqual({ domain: 'Sports' })
    expect(changed.appliedFilters).toEqual({})

    const submitted = searchReducer(changed, searchSubmitted())
    expect(submitted.appliedFilters).toEqual({ domain: 'Sports' })
  })

  it('removes a criterion that is set back to "any"', () => {
    const withDomain = searchReducer(initialSearchState, filtersChanged({ domain: 'Sports', year: 2025 }))
    const cleared = searchReducer(withDomain, filtersChanged({ domain: null }))
    expect(cleared.draftFilters).toEqual({ year: 2025 })
  })

  it('applies free-text filters and remembers them as parsed filters', () => {
    const state = searchReducer(
      initialSearchState,
      naturalLanguageFiltersApplied({ status: 'Approved', domain: null, year: 2025 }),
    )
    expect(state.appliedFilters).toEqual({ status: 'Approved', year: 2025 })
    expect(state.draftFilters).toEqual(state.appliedFilters)
    expect(state.parsedFilters).toEqual({ status: 'Approved', year: 2025 })
  })

  it('applies a saved query and marks it active until the filters change', () => {
    const applied = searchReducer(initialSearchState, savedQueryApplied(approvedNonProfitsQuery))
    expect(applied.appliedFilters).toEqual(approvedNonProfitsQuery.filters)
    expect(applied.activeSavedQueryId).toBe(approvedNonProfitsQuery.id)

    const changed = searchReducer(applied, filtersChanged({ year: 2024 }))
    expect(changed.activeSavedQueryId).toBeNull()
  })

  it('resets everything to the initial state', () => {
    const dirty = searchReducer(initialSearchState, savedQueryApplied(approvedNonProfitsQuery))
    expect(searchReducer(dirty, filtersReset())).toEqual(initialSearchState)
  })
})
