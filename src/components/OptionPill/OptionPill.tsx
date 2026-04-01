import styles from './OptionPill.module.css'

type OptionPillProps = {
  label: string
  isActive?: boolean
  onClick?: () => void
}

export function OptionPill({
  label,
  isActive = false,
  onClick,
}: OptionPillProps) {
  return (
    <button
      type="button"
      className={isActive ? `${styles.pill} ${styles.active}` : styles.pill}
      onClick={onClick}
      aria-pressed={isActive}
    >
      {label}
    </button>
  )
}