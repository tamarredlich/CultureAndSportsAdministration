import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogTitle from '@mui/material/DialogTitle'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useState, type FormEvent } from 'react'
import { describeFilters } from '../../constants/labels'
import type { GrantSearchFilters } from '../../types/grants'

interface SaveQueryDialogProps {
  filters: GrantSearchFilters
  isSaving: boolean
  errorMessage: string | null
  onSave: (name: string) => void
  onClose: () => void
}

const MAX_NAME_LENGTH = 100

/** Mounted only while open, so every opening starts with an empty name. */
export function SaveQueryDialog({ filters, isSaving, errorMessage, onSave, onClose }: SaveQueryDialogProps) {
  const [name, setName] = useState('')
  const [hasSubmitted, setHasSubmitted] = useState(false)

  const filterDescriptions = describeFilters(filters)
  const isNameMissing = name.trim() === ''
  const nameError = hasSubmitted && isNameMissing ? 'יש להזין שם לשאילתה.' : errorMessage

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setHasSubmitted(true)
    if (!isNameMissing) {
      onSave(name)
    }
  }

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs" aria-labelledby="save-query-dialog-title">
      <form onSubmit={handleSubmit} noValidate>
        <DialogTitle id="save-query-dialog-title">שמירת חיפוש</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              autoFocus
              required
              fullWidth
              label="שם השאילתה"
              value={name}
              onChange={(event) => setName(event.target.value)}
              error={Boolean(nameError)}
              helperText={nameError}
              slotProps={{ htmlInput: { maxLength: MAX_NAME_LENGTH } }}
            />
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              <Typography variant="body2" color="text.secondary">
                מסננים שיישמרו:
              </Typography>
              {filterDescriptions.length === 0 ? (
                <Typography variant="body2">ללא מסננים (כל הבקשות)</Typography>
              ) : (
                filterDescriptions.map(({ field, label }) => <Chip key={field} label={label} size="small" />)
              )}
            </Stack>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} color="inherit">
            ביטול
          </Button>
          <Button type="submit" variant="contained" loading={isSaving}>
            שמירה
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
