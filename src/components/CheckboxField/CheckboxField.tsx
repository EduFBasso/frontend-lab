import styles from './CheckboxField.module.css'

type CheckboxFieldProps = {
  label: string
  description?: string
  checked: boolean
  disabled?: boolean
  error?: string
  onChange: (checked: boolean) => void
}

export function CheckboxField({
  label,
  description,
  checked,
  disabled = false,
  error,
  onChange,
}: CheckboxFieldProps) {
  return (
    <label className={disabled ? `${styles.field} ${styles.disabled}` : styles.field}>
      <span className={error ? `${styles.box} ${styles.boxError}` : styles.boxWrap}>
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className={styles.box} aria-hidden="true" />
      </span>

      <span className={styles.content}>
        <strong>{label}</strong>
        {description ? <small>{description}</small> : null}
        {error ? <em>{error}</em> : null}
      </span>
    </label>
  )
}