import { AppIcon, type IconName } from '../../icons/AppIcon'
import styles from '../ClientCard.module.css'

type ClientCardInfoRowProps = {
  icon: IconName
  label: string
  value: string
}

export function ClientCardInfoRow({
  icon,
  label,
  value,
}: ClientCardInfoRowProps) {
  return (
    <div className={styles.infoRow}>
      <span className={styles.infoIcon} aria-hidden="true">
        <AppIcon name={icon} size={16} />
      </span>
      <div className={styles.infoContent}>
        <span className={styles.metricLabel}>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  )
}