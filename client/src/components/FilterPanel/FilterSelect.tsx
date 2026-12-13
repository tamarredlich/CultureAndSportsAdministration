import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import Select, { type SelectChangeEvent } from '@mui/material/Select'

interface FilterSelectProps<TOption extends string | number> {
  id: string
  label: string
  value: TOption | null | undefined
  options: readonly TOption[]
  getOptionLabel: (option: TOption) => string
  onChange: (value: TOption | null) => void
}

const ANY_VALUE = ''

/** A labelled select whose empty choice ("הכל") means the criterion is not applied. */
export function FilterSelect<TOption extends string | number>({
  id,
  label,
  value,
  options,
  getOptionLabel,
  onChange,
}: FilterSelectProps<TOption>) {
  const labelId = `${id}-label`

  const handleChange = (event: SelectChangeEvent) => {
    const selected = options.find((option) => String(option) === event.target.value)
    onChange(selected ?? null)
  }

  return (
    <FormControl fullWidth size="small">
      <InputLabel id={labelId}>{label}</InputLabel>
      <Select id={id} labelId={labelId} label={label} value={value == null ? ANY_VALUE : String(value)} onChange={handleChange}>
        <MenuItem value={ANY_VALUE}>הכל</MenuItem>
        {options.map((option) => (
          <MenuItem key={option} value={String(option)}>
            {getOptionLabel(option)}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}
