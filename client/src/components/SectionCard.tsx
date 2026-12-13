import Paper from '@mui/material/Paper'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import type { ReactNode } from 'react'

interface SectionCardProps {
  title?: string
  /** Rendered at the end of the title row, e.g. a result count or an action. */
  titleAction?: ReactNode
  children: ReactNode
}

/** The page's shared card: an outlined panel with an optional section heading. */
export function SectionCard({ title, titleAction, children }: SectionCardProps) {
  return (
    <Paper component="section" sx={{ p: { xs: 2, md: 3 }, height: '100%' }}>
      {title && (
        <Stack direction="row" sx={{ mb: 2, alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
          <Typography variant="h2" component="h2">
            {title}
          </Typography>
          {titleAction}
        </Stack>
      )}
      {children}
    </Paper>
  )
}
