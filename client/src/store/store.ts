import { configureStore } from '@reduxjs/toolkit'
import { grantsApi } from '../api/grantsApi'
import { searchReducer } from './searchSlice'

/** A factory rather than a singleton, so every test gets an isolated store. */
export function createAppStore() {
  return configureStore({
    reducer: {
      search: searchReducer,
      [grantsApi.reducerPath]: grantsApi.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(grantsApi.middleware),
  })
}

export type AppStore = ReturnType<typeof createAppStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
