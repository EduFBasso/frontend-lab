import styles from './Badge.module.css'

type BadgeTone = 'success' | 'warning' | 'danger' | 'neutral'

type BadgeProps = {
  label: string
  tone?: BadgeTone
}

export function Badge({ label, tone = 'neutral' }: BadgeProps) {
  return <span className={[styles.badge, styles[tone]].join(' ')}>{label}</span>
}