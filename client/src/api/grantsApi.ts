import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type {
  CreateSavedQueryRequest,
  GrantRequest,
  GrantSearchFilters,
  NaturalLanguageSearchResponse,
  SavedQuery,
} from '../types/grants'

const DEFAULT_API_BASE_URL = 'http://localhost:5080/api'

/**
 * Removes criteria that mean "any", so they are not sent to the API and so equal
 * searches share one RTK Query cache entry.
 */
export function compactFilters(filters: GrantSearchFilters): GrantSearchFilters {
  return Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== null && value !== undefined),
  ) as GrantSearchFilters
}

export const grantsApi = createApi({
  reducerPath: 'grantsApi',
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_BASE_URL ?? DEFAULT_API_BASE_URL }),
  tagTypes: ['SavedQuery'],
  endpoints: (builder) => ({
    searchGrantRequests: builder.query<GrantRequest[], GrantSearchFilters>({
      query: (filters) => ({ url: 'grant-requests', params: compactFilters(filters) }),
    }),
    naturalLanguageSearch: builder.mutation<NaturalLanguageSearchResponse, string>({
      query: (query) => ({ url: 'grant-requests/natural-language-search', method: 'POST', body: { query } }),
    }),
    getSavedQueries: builder.query<SavedQuery[], void>({
      query: () => 'saved-queries',
      providesTags: ['SavedQuery'],
    }),
    createSavedQuery: builder.mutation<SavedQuery, CreateSavedQueryRequest>({
      query: (request) => ({ url: 'saved-queries', method: 'POST', body: request }),
      invalidatesTags: ['SavedQuery'],
    }),
    deleteSavedQuery: builder.mutation<void, number>({
      query: (id) => ({ url: `saved-queries/${id}`, method: 'DELETE' }),
      invalidatesTags: ['SavedQuery'],
    }),
  }),
})

export const {
  useSearchGrantRequestsQuery,
  useNaturalLanguageSearchMutation,
  useGetSavedQueriesQuery,
  useCreateSavedQueryMutation,
  useDeleteSavedQueryMutation,
} = grantsApi
