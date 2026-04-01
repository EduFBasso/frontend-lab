import styles from './CheckTile.module.css'

type CheckTileProps = {
  label: string
  isChecked?: boolean
  onClick?: () => void
}

export function CheckTile({
  label,
  isChecked = false,
  onClick,
}: CheckTileProps) {
  return (
    <button
      type="button"
      className={isChecked ? `${styles.tile} ${styles.checked}` : styles.tile}
      onClick={onClick}
      aria-pressed={isChecked}
    >
      <span className={styles.marker} aria-hidden="true" />
      <span>{label}</span>
    </button>
  )
}