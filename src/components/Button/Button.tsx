import styles from './Button.module.css'

type ButtonVariant = 'primary' | 'secondary' | 'danger'

type ButtonProps = {
  label: string
  variant?: ButtonVariant
  isLoading?: boolean
  onClick?: () => void
}

export function Button({
  label,
  variant = 'primary',
  isLoading = false,
  onClick,
}: ButtonProps) {
  const className = [styles.button, styles[variant]].join(' ')

  return (
    <button type="button" className={className} disabled={isLoading} onClick={onClick}>
      <span className={styles.glow} aria-hidden="true" />
      <span>{isLoading ? `${label}...` : label}</span>
    </button>
  )
}