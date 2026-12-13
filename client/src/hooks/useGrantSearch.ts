import { getErrorMessage } from '../api/apiError'
import {
  compactFilters,
  grantsApi,
  useNaturalLanguageSearchMutation,
  useSearchGrantRequestsQuery,
} from '../api/grantsApi'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import {
  filtersChanged,
  filtersReset,
  naturalLanguageFiltersApplied,
  savedQueryApplied,
  searchSubmitted,
  textFilterChanged,
} from '../store/searchSlice'
import type { GrantRequest, GrantSearchFilters, SavedQuery } from '../types/grants'

const NO_GRANTS: GrantRequest[] = []

const NATURAL_LANGUAGE_STATUS_MESSAGES = { 400: 'יש להזין טקסט חיפוש באורך של עד 500 תווים.' }

function matchesText(grant: GrantRequest, text: string): boolean {
  const normalizedText = text.trim().toLowerCase()
  return (
    normalizedText === '' ||
    grant.organizationName.toLowerCase().includes(normalizedText) ||
    grant.requestNumber.toLowerCase().includes(normalizedText)
  )
}

/** Search state, results and actions for the grants page: structured, free-text and saved-query searches. */
export function useGrantSearch() {
  const dispatch = useAppDispatch()
  const { draftFilters, appliedFilters, parsedFilters, activeSavedQueryId, textFilter } = useAppSelector(
    (state) => state.search,
  )
  const searchResult = useSearchGrantRequestsQuery(appliedFilters)
  const [runNaturalLanguageSearch, naturalLanguageResult] = useNaturalLanguageSearchMutation()

  const grants = (searchResult.data ?? NO_GRANTS).filter((grant) => matchesText(grant, textFilter))

  const changeFilters = (changes: GrantSearchFilters) => dispatch(filtersChanged(changes))
  const changeTextFilter = (text: string) => dispatch(textFilterChanged(text))
  const submitSearch = () => dispatch(searchSubmitted())
  const resetFilters = () => dispatch(filtersReset())
  const applySavedQuery = (savedQuery: SavedQuery) => dispatch(savedQueryApplied(savedQuery))

  const searchByText = async (query: string) => {
    const { data } = await runNaturalLanguageSearch(query)
    if (!data) {
      return
    }
    const filters = compactFilters(data.filters)
    // The response already holds the results, so seed the search cache instead of fetching them again.
    await dispatch(grantsApi.util.upsertQueryData('searchGrantRequests', filters, data.results))
    dispatch(naturalLanguageFiltersApplied(filters))
  }

  return {
    draftFilters,
    appliedFilters,
    parsedFilters,
    activeSavedQueryId,
    textFilter,
    grants,
    isLoadingGrants: searchResult.isFetching,
    grantsErrorMessage: getErrorMessage(searchResult.error),
    isSearchingByText: naturalLanguageResult.isLoading,
    textSearchErrorMessage: getErrorMessage(naturalLanguageResult.error, NATURAL_LANGUAGE_STATUS_MESSAGES),
    changeFilters,
    changeTextFilter,
    submitSearch,
    resetFilters,
    applySavedQuery,
    searchByText,
  }
}
