import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import logo from '../../assets/logo.png'
import { BRAND_STRIPE_COLORS } from '../../theme/theme'

const BRAND_STRIPE_GRADIENT = `linear-gradient(to left, ${BRAND_STRIPE_COLORS.join(', ')})`

export function AppHeader() {
  return (
    <AppBar position="static" color="inherit" elevation={0}>
      <Toolbar sx={{ gap: 2, py: 1 }}>
        <Box component="img" src={logo} alt="משרד התרבות והספורט" sx={{ height: 56 }} />
        <Stack sx={{ flexGrow: 1 }}>
          <Typography variant="h1" component="h1">
            מערכת תמיכות – מינהל התרבות והספורט
          </Typography>
          <Typography variant="body2" color="text.secondary">
            מערכת פנימית לניהול וחיפוש בקשות תמיכה
          </Typography>
        </Stack>
        <Chip label="גרסת POC" size="small" color="primary" variant="outlined" />
      </Toolbar>
      <Box aria-hidden sx={{ height: 4, backgroundImage: BRAND_STRIPE_GRADIENT }} />
    </AppBar>
  )
}
