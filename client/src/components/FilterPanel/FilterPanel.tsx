import BookmarkAddOutlinedIcon from '@mui/icons-material/BookmarkAddOutlined'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import type { FormEvent } from 'react'
import { DOMAIN_LABELS, FILTER_FIELD_LABELS, ORGANIZATION_TYPE_LABELS, STATUS_LABELS, SUPPORT_YEARS } from '../../constants/labels'
import { DOMAINS, ORGANIZATION_TYPES, REQUEST_STATUSES, type GrantSearchFilters } from '../../types/grants'
import { FilterSelect } from './FilterSelect'
import { SectionCard } from '../SectionCard/SectionCard'

interface FilterPanelProps {
  filters: GrantSearchFilters
  textFilter: string
  onFiltersChange: (changes: GrantSearchFilters) => void
  onTextFilterChange: (text: string) => void
  onSearch: () => void
  onReset: () => void
  onSaveQuery: () => void
}

export function FilterPanel({
  filters,
  textFilter,
  onFiltersChange,
  onTextFilterChange,
  onSearch,
  onReset,
  onSaveQuery,
}: FilterPanelProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch()
  }

  return (
    <SectionCard>
      <Box
        component="form"
        onSubmit={handleSubmit}
        aria-label="סינון בקשות תמיכה"
        sx={{
          display: 'grid',
          gap: 2,
          alignItems: 'center',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr) 1.5fr auto' },
        }}
      >
        <FilterSelect
          id="organization-type-filter"
          label={FILTER_FIELD_LABELS.organizationType}
          value={filters.organizationType}
          options={ORGANIZATION_TYPES}
          getOptionLabel={(type) => ORGANIZATION_TYPE_LABELS[type]}
          onChange={(organizationType) => onFiltersChange({ organizationType })}
        />
        <FilterSelect
          id="domain-filter"
          label={FILTER_FIELD_LABELS.domain}
          value={filters.domain}
          options={DOMAINS}
          getOptionLabel={(domain) => DOMAIN_LABELS[domain]}
          onChange={(domain) => onFiltersChange({ domain })}
        />
        <FilterSelect
          id="status-filter"
          label={FILTER_FIELD_LABELS.status}
          value={filters.status}
          options={REQUEST_STATUSES}
          getOptionLabel={(status) => STATUS_LABELS[status]}
          onChange={(status) => onFiltersChange({ status })}
        />
        <FilterSelect
          id="year-filter"
          label={FILTER_FIELD_LABELS.year}
          value={filters.year}
          options={SUPPORT_YEARS}
          getOptionLabel={String}
          onChange={(year) => onFiltersChange({ year })}
        />
        <TextField
          size="small"
          label="חיפוש חופשי (שם גוף / מספר)"
          value={textFilter}
          onChange={(event) => onTextFilterChange(event.target.value)}
        />
        <Stack direction="row" spacing={1} sx={{ gridColumn: { sm: '1 / -1', lg: 'auto' }, justifyContent: 'flex-end' }}>
          <Button variant="outlined" startIcon={<BookmarkAddOutlinedIcon />} onClick={onSaveQuery}>
            שמור שאילתה
          </Button>
          <Button variant="outlined" color="inherit" onClick={onReset}>
            נקה מסננים
          </Button>
          <Button type="submit" variant="contained">
            חפש
          </Button>
        </Stack>
      </Box>
    </SectionCard>
  )
}
