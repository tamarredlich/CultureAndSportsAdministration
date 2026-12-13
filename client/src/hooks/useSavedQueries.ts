import { getErrorMessage } from '../api/apiError'
import { useCreateSavedQueryMutation, useDeleteSavedQueryMutation, useGetSavedQueriesQuery } from '../api/grantsApi'
import type { GrantSearchFilters, SavedQuery } from '../types/grants'

const NO_SAVED_QUERIES: SavedQuery[] = []

const SAVE_STATUS_MESSAGES = {
  400: 'שם השאילתה אינו תקין (עד 100 תווים).',
  409: 'כבר קיימת שאילתה שמורה בשם זה. בחרו שם אחר.',
}

/** The saved-queries list and its save / delete actions. The list refreshes itself after each change. */
export function useSavedQueries() {
  const savedQueriesResult = useGetSavedQueriesQuery()
  const [createSavedQuery, createResult] = useCreateSavedQueryMutation()
  const [deleteSavedQuery, deleteResult] = useDeleteSavedQueryMutation()

  /** Resolves to true when the query was saved. */
  const saveQuery = async (name: string, filters: GrantSearchFilters): Promise<boolean> => {
    const { error } = await createSavedQuery({ name: name.trim(), filters })
    return !error
  }

  /** Resolves to true when the query was deleted. */
  const deleteQuery = async (id: number): Promise<boolean> => {
    const { error } = await deleteSavedQuery(id)
    return !error
  }

  return {
    savedQueries: savedQueriesResult.data ?? NO_SAVED_QUERIES,
    isLoadingSavedQueries: savedQueriesResult.isLoading,
    savedQueriesErrorMessage: getErrorMessage(savedQueriesResult.error ?? deleteResult.error),
    isSaving: createResult.isLoading,
    saveErrorMessage: getErrorMessage(createResult.error, SAVE_STATUS_MESSAGES),
    resetSaveError: createResult.reset,
    saveQuery,
    deleteQuery,
  }
}
