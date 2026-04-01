import styles from './InputField.module.css'

type InputFieldProps = {
  label: string
  hint?: string
  error?: string
  placeholder?: string
  defaultValue?: string
}

export function InputField({
  label,
  hint,
  error,
  placeholder,
  defaultValue,
}: InputFieldProps) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      <input
        className={error ? `${styles.input} ${styles.inputError}` : styles.input}
        placeholder={placeholder}
        defaultValue={defaultValue}
      />
      {error ? (
        <span className={styles.error}>{error}</span>
      ) : hint ? (
        <span className={styles.hint}>{hint}</span>
      ) : null}
    </label>
  )
}