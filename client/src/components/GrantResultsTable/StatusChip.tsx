import Chip from '@mui/material/Chip'
import { alpha } from '@mui/material/styles'
import { STATUS_LABELS } from '../../constants/labels'
import type { RequestStatus } from '../../types/grants'

type StatusColor = 'info' | 'warning' | 'success' | 'error'

const STATUS_COLORS: Record<RequestStatus, StatusColor> = {
  Submitted: 'info',
  UnderReview: 'warning',
  Approved: 'success',
  Rejected: 'error',
}

interface StatusChipProps {
  status: RequestStatus
}

export function StatusChip({ status }: StatusChipProps) {
  const color = STATUS_COLORS[status]

  return (
    <Chip
      label={STATUS_LABELS[status]}
      size="small"
      sx={(theme) => ({
        fontWeight: 500,
        color: theme.palette[color].dark,
        backgroundColor: alpha(theme.palette[color].main, 0.15),
      })}
    />
  )
}
