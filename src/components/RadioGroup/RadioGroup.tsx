import styles from './RadioGroup.module.css'

type RadioOption = {
  value: string
  label: string
  disabled?: boolean
}

type RadioGroupProps = {
  label: string
  value: string
  options: RadioOption[]
  orientation?: 'horizontal' | 'vertical'
  hint?: string
  error?: string
  onChange: (value: string) => void
}

export function RadioGroup({
  label,
  value,
  options,
  orientation = 'vertical',
  hint,
  error,
  onChange,
}: RadioGroupProps) {
  return (
    <fieldset className={styles.group}>
      <legend className={styles.legend}>{label}</legend>

      <div
        className={
          orientation === 'horizontal' ? `${styles.options} ${styles.horizontal}` : styles.options
        }
      >
        {options.map((option) => (
          <label
            key={option.value}
            className={option.disabled ? `${styles.option} ${styles.disabled}` : styles.option}
          >
            <span className={styles.dotWrap}>
              <input
                type="radio"
                name={label}
                checked={value === option.value}
                disabled={option.disabled}
                onChange={() => onChange(option.value)}
              />
              <span className={error ? `${styles.dot} ${styles.dotError}` : styles.dot} />
            </span>
            <span>{option.label}</span>
          </label>
        ))}
      </div>

      {error ? <p className={styles.error}>{error}</p> : hint ? <p className={styles.hint}>{hint}</p> : null}
    </fieldset>
  )
}