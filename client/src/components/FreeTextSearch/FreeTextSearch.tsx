import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import InputAdornment from '@mui/material/InputAdornment'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import { useState, type FormEvent } from 'react'
import type { GrantSearchFilters } from '../../types/grants'
import { ParsedFiltersChips } from './ParsedFiltersChips'
import { SectionCard } from '../SectionCard/SectionCard'

interface FreeTextSearchProps {
  parsedFilters: GrantSearchFilters | null
  isSearching: boolean
  errorMessage: string | null
  onSearch: (query: string) => void
}

const MAX_QUERY_LENGTH = 500

export function FreeTextSearch({ parsedFilters, isSearching, errorMessage, onSearch }: FreeTextSearchProps) {
  const [query, setQuery] = useState('')

  const isQueryEmpty = query.trim() === ''

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch(query.trim())
  }

  return (
    <SectionCard title="תשאול בשפה חופשית (AI)">
      <Stack spacing={2}>
        <Stack component="form" onSubmit={handleSubmit} direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField
            fullWidth
            label="מה תרצו לחפש?"
            placeholder="לדוגמה: הצג בקשות שאושרו לעמותות בספורט ב-2025"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            slotProps={{
              htmlInput: { maxLength: MAX_QUERY_LENGTH },
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <AutoAwesomeIcon color="primary" aria-hidden />
                  </InputAdornment>
                ),
              },
            }}
          />
          <Button
            type="submit"
            variant="contained"
            size="large"
            loading={isSearching}
            disabled={isQueryEmpty}
            sx={{ flexShrink: 0, px: 4 }}
          >
            פענח וחפש
          </Button>
        </Stack>
        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
        {parsedFilters && <ParsedFiltersChips filters={parsedFilters} />}
      </Stack>
    </SectionCard>
  )
}
