import { createTheme } from '@mui/material/styles'

/** Colors taken from the ministry logo (docs/logo.jpg). */
const BRAND = {
  blue: '#4C6CAD',
  darkBlue: '#3A5390',
  green: '#006937',
  lightGreen: '#6FA554',
  cyan: '#3BAACB',
  orange: '#F5963F',
  red: '#E84E5A',
} as const

export const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: { main: BRAND.blue, dark: BRAND.darkBlue },
    secondary: { main: BRAND.green },
    success: { main: BRAND.lightGreen, dark: BRAND.green },
    info: { main: BRAND.cyan },
    warning: { main: BRAND.orange },
    error: { main: BRAND.red },
    background: { default: '#F4F6FA', paper: '#FFFFFF' },
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: 'Rubik, Arial, sans-serif',
    h1: { fontSize: '1.375rem', fontWeight: 700 },
    h2: { fontSize: '1.125rem', fontWeight: 600 },
    button: { fontWeight: 500 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
    },
    MuiPaper: {
      defaultProps: { variant: 'outlined' },
    },
    MuiTableCell: {
      styleOverrides: {
        head: ({ theme }) => ({
          fontWeight: 600,
          color: theme.palette.text.secondary,
          backgroundColor: theme.palette.background.default,
        }),
      },
    },
  },
})

/** The logo's color sequence, used for the brand stripe under the header. */
export const BRAND_STRIPE_COLORS = [BRAND.green, BRAND.lightGreen, BRAND.cyan, BRAND.blue, BRAND.red, BRAND.orange]
