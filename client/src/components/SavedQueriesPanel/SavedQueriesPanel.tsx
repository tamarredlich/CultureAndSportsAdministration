import AddIcon from '@mui/icons-material/Add'
import BookmarkIcon from '@mui/icons-material/Bookmark'
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import Alert from '@mui/material/Alert'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import CircularProgress from '@mui/material/CircularProgress'
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemIcon from '@mui/material/ListItemIcon'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { describeFilters } from '../../constants/labels'
import type { SavedQuery } from '../../types/grants'
import { SectionCard } from '../SectionCard/SectionCard'

interface SavedQueriesPanelProps {
  savedQueries: SavedQuery[]
  activeQueryId: number | null
  isLoading: boolean
  errorMessage: string | null
  onApply: (savedQuery: SavedQuery) => void
  onDelete: (savedQuery: SavedQuery) => void
  onSaveCurrent: () => void
}

function summarizeFilters(savedQuery: SavedQuery): string {
  const labels = describeFilters(savedQuery.filters).map(({ label }) => label)
  return labels.length > 0 ? labels.join(' · ') : 'כל הבקשות'
}

export function SavedQueriesPanel({
  savedQueries,
  activeQueryId,
  isLoading,
  errorMessage,
  onApply,
  onDelete,
  onSaveCurrent,
}: SavedQueriesPanelProps) {
  return (
    <SectionCard title="שאילתות שמורות">
      <Stack spacing={2}>
        {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
        {isLoading && <CircularProgress size={28} aria-label="טוען שאילתות שמורות" sx={{ alignSelf: 'center' }} />}
        {!isLoading && savedQueries.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            אין שאילתות שמורות עדיין.
          </Typography>
        )}
        {savedQueries.length > 0 && (
          <List disablePadding aria-label="רשימת שאילתות שמורות">
            {savedQueries.map((savedQuery) => {
              const isActive = savedQuery.id === activeQueryId
              return (
                <ListItem
                  key={savedQuery.id}
                  disablePadding
                  sx={{ mb: 1, border: 1, borderColor: isActive ? 'primary.main' : 'divider', borderRadius: 1 }}
                  secondaryAction={
                    <IconButton edge="end" aria-label={`מחיקת השאילתה ${savedQuery.name}`} onClick={() => onDelete(savedQuery)}>
                      <DeleteOutlinedIcon color="error" />
                    </IconButton>
                  }
                >
                  <ListItemButton selected={isActive} onClick={() => onApply(savedQuery)} sx={{ borderRadius: 1 }}>
                    <ListItemIcon sx={{ minWidth: 36 }}>
                      {isActive ? <BookmarkIcon color="primary" /> : <BookmarkBorderIcon />}
                    </ListItemIcon>
                    <ListItemText
                      primary={savedQuery.name}
                      secondary={summarizeFilters(savedQuery)}
                      slotProps={{ secondary: { variant: 'caption' } }}
                    />
                    {isActive && <Chip label="פעילה" size="small" color="primary" sx={{ ml: 1 }} />}
                  </ListItemButton>
                </ListItem>
              )
            })}
          </List>
        )}
        <Button variant="outlined" fullWidth startIcon={<AddIcon />} onClick={onSaveCurrent}>
          שמור חיפוש נוכחי
        </Button>
      </Stack>
    </SectionCard>
  )
}
