import Alert from '@mui/material/Alert'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import { DOMAIN_LABELS, ORGANIZATION_TYPE_LABELS } from '../../constants/labels'
import type { GrantRequest } from '../../types/grants'
import { SectionCard } from '../SectionCard/SectionCard'
import { StatusChip } from './StatusChip'

interface GrantResultsTableProps {
  grants: GrantRequest[]
  isLoading: boolean
  errorMessage: string | null
}

const TABLE_TITLE = 'תוצאות חיפוש בקשות תמיכה'

const COLUMN_HEADERS = ['מספר בקשה', 'שם הגוף המגיש', 'סוג גוף', 'תחום', 'שנה', 'סכום מבוקש', 'סטטוס']

const currencyFormatter = new Intl.NumberFormat('he-IL', {
  style: 'currency',
  currency: 'ILS',
  maximumFractionDigits: 0,
})

export function GrantResultsTable({ grants, isLoading, errorMessage }: GrantResultsTableProps) {
  const title = isLoading || errorMessage ? TABLE_TITLE : `${TABLE_TITLE} (${grants.length} תוצאות)`

  return (
    <SectionCard title={title}>
      <GrantResultsContent grants={grants} isLoading={isLoading} errorMessage={errorMessage} />
    </SectionCard>
  )
}

function GrantResultsContent({ grants, isLoading, errorMessage }: GrantResultsTableProps) {
  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
        <CircularProgress aria-label="טוען תוצאות" />
      </Box>
    )
  }
  if (errorMessage) {
    return <Alert severity="error">{errorMessage}</Alert>
  }
  if (grants.length === 0) {
    return <Alert severity="info">לא נמצאו בקשות התואמות את החיפוש.</Alert>
  }

  return (
    <TableContainer component={Box} sx={{ border: 1, borderColor: 'divider', borderRadius: 1 }}>
      <Table size="small" aria-label={TABLE_TITLE}>
        <TableHead>
          <TableRow>
            {COLUMN_HEADERS.map((header) => (
              <TableCell key={header}>{header}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {grants.map((grant) => (
            <TableRow key={grant.id} hover>
              <TableCell>{grant.requestNumber}</TableCell>
              <TableCell>{grant.organizationName}</TableCell>
              <TableCell>{ORGANIZATION_TYPE_LABELS[grant.organizationType]}</TableCell>
              <TableCell>{DOMAIN_LABELS[grant.domain]}</TableCell>
              <TableCell>{grant.year}</TableCell>
              <TableCell>{currencyFormatter.format(grant.requestedAmount)}</TableCell>
              <TableCell>
                <StatusChip status={grant.status} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
