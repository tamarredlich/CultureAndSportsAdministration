import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Snackbar from '@mui/material/Snackbar'
import Stack from '@mui/material/Stack'
import { useState } from 'react'
import { FilterPanel } from '../../components/FilterPanel/FilterPanel'
import { FreeTextSearch } from '../../components/FreeTextSearch/FreeTextSearch'
import { GrantResultsTable } from '../../components/GrantResultsTable/GrantResultsTable'
import { SavedQueriesPanel } from '../../components/SavedQueriesPanel/SavedQueriesPanel'
import { SaveQueryDialog } from '../../components/SaveQueryDialog/SaveQueryDialog'
import { useGrantSearch } from '../../hooks/useGrantSearch'
import { useSavedQueries } from '../../hooks/useSavedQueries'
import type { SavedQuery } from '../../types/grants'

const NOTIFICATION_DURATION_MS = 3000

export function GrantsSearchPage() {
  const search = useGrantSearch()
  const savedQueries = useSavedQueries()
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false)
  const [notification, setNotification] = useState<string | null>(null)

  const handleOpenSaveDialog = () => {
    savedQueries.resetSaveError()
    setIsSaveDialogOpen(true)
  }

  const handleSaveQuery = async (name: string) => {
    if (await savedQueries.saveQuery(name, search.appliedFilters)) {
      setIsSaveDialogOpen(false)
      setNotification(`השאילתה "${name.trim()}" נשמרה`)
    }
  }

  const handleApplySavedQuery = (savedQuery: SavedQuery) => {
    search.applySavedQuery(savedQuery)
    setNotification(`הוחלה השאילתה "${savedQuery.name}"`)
  }

  const handleDeleteSavedQuery = async (savedQuery: SavedQuery) => {
    if (await savedQueries.deleteQuery(savedQuery.id)) {
      setNotification(`השאילתה "${savedQuery.name}" נמחקה`)
    }
  }

  return (
    <Container component="main" maxWidth="xl" sx={{ py: 3 }}>
      <Stack spacing={3}>
        <FreeTextSearch
          parsedFilters={search.parsedFilters}
          isSearching={search.isSearchingByText}
          errorMessage={search.textSearchErrorMessage}
          onSearch={search.searchByText}
        />
        <FilterPanel
          filters={search.draftFilters}
          textFilter={search.textFilter}
          onFiltersChange={search.changeFilters}
          onTextFilterChange={search.changeTextFilter}
          onSearch={search.submitSearch}
          onReset={search.resetFilters}
          onSaveQuery={handleOpenSaveDialog}
        />
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4, lg: 3 }}>
            <SavedQueriesPanel
              savedQueries={savedQueries.savedQueries}
              activeQueryId={search.activeSavedQueryId}
              isLoading={savedQueries.isLoadingSavedQueries}
              errorMessage={savedQueries.savedQueriesErrorMessage}
              onApply={handleApplySavedQuery}
              onDelete={handleDeleteSavedQuery}
              onSaveCurrent={handleOpenSaveDialog}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 8, lg: 9 }}>
            <GrantResultsTable
              grants={search.grants}
              isLoading={search.isLoadingGrants}
              errorMessage={search.grantsErrorMessage}
            />
          </Grid>
        </Grid>
      </Stack>
      {isSaveDialogOpen && (
        <SaveQueryDialog
          filters={search.appliedFilters}
          isSaving={savedQueries.isSaving}
          errorMessage={savedQueries.saveErrorMessage}
          onSave={handleSaveQuery}
          onClose={() => setIsSaveDialogOpen(false)}
        />
      )}
      <Snackbar
        open={notification !== null}
        message={notification}
        autoHideDuration={NOTIFICATION_DURATION_MS}
        onClose={() => setNotification(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Container>
  )
}
