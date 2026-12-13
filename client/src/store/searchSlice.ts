import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { compactFilters, grantsApi } from '../api/grantsApi'
import type { GrantSearchFilters, SavedQuery } from '../types/grants'

export interface SearchState {
  /** What the filter bar shows; becomes the search only when submitted. */
  draftFilters: GrantSearchFilters
  /** The filters the results are fetched with. */
  appliedFilters: GrantSearchFilters
  /** Filters recognized by the last free-text search, or null when the search was not free text. */
  parsedFilters: GrantSearchFilters | null
  activeSavedQueryId: number | null
  /** Narrows the loaded results by organization name or request number, in the browser. */
  textFilter: string
}

export const initialSearchState: SearchState = {
  draftFilters: {},
  appliedFilters: {},
  parsedFilters: null,
  activeSavedQueryId: null,
  textFilter: '',
}

function applyFilters(state: SearchState, filters: GrantSearchFilters): void {
  const compacted = compactFilters(filters)
  state.draftFilters = compacted
  state.appliedFilters = compacted
}

const searchSlice = createSlice({
  name: 'search',
  initialState: initialSearchState,
  reducers: {
    filtersChanged(state, action: PayloadAction<GrantSearchFilters>) {
      state.draftFilters = compactFilters({ ...state.draftFilters, ...action.payload })
      state.activeSavedQueryId = null
    },
    textFilterChanged(state, action: PayloadAction<string>) {
      state.textFilter = action.payload
    },
    searchSubmitted(state) {
      state.appliedFilters = state.draftFilters
      state.parsedFilters = null
    },
    filtersReset() {
      return initialSearchState
    },
    naturalLanguageFiltersApplied(state, action: PayloadAction<GrantSearchFilters>) {
      applyFilters(state, action.payload)
      state.parsedFilters = compactFilters(action.payload)
      state.activeSavedQueryId = null
    },
    savedQueryApplied(state, action: PayloadAction<SavedQuery>) {
      applyFilters(state, action.payload.filters)
      state.parsedFilters = null
      state.activeSavedQueryId = action.payload.id
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(grantsApi.endpoints.deleteSavedQuery.matchFulfilled, (state, action) => {
      if (action.meta.arg.originalArgs === state.activeSavedQueryId) {
        state.activeSavedQueryId = null
      }
    })
  },
})

export const {
  filtersChanged,
  textFilterChanged,
  searchSubmitted,
  filtersReset,
  naturalLanguageFiltersApplied,
  savedQueryApplied,
} = searchSlice.actions

export const searchReducer = searchSlice.reducer
