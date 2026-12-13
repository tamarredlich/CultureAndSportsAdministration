import TuneIcon from '@mui/icons-material/Tune'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { describeFilters } from '../../constants/labels'
import type { GrantSearchFilters } from '../../types/grants'

interface ParsedFiltersChipsProps {
  filters: GrantSearchFilters
}

export function ParsedFiltersChips({ filters }: ParsedFiltersChipsProps) {
  const descriptions = describeFilters(filters)

  return (
    <Stack direction="row" sx={{ alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
      <TuneIcon fontSize="small" color="action" aria-hidden />
      <Typography variant="body2" color="text.secondary">
        פילטרים שזוהו:
      </Typography>
      {descriptions.length === 0 ? (
        <Typography variant="body2">לא זוהו מסננים – מוצגות כל הבקשות</Typography>
      ) : (
        descriptions.map(({ field, label }) => <Chip key={field} label={label} size="small" />)
      )}
    </Stack>
  )
}
