import { AppIcon, type IconName } from '../../icons/AppIcon'
import styles from '../ClientCard.module.css'

type ActionItem = {
  icon: IconName
  label: string
}

type ClientCardActionBarProps = {
  actions: ActionItem[]
}

export function ClientCardActionBar({ actions }: ClientCardActionBarProps) {
  return (
    <div className={styles.actions}>
      {actions.map((action) => (
        <button
          key={action.label}
          type="button"
          className={styles.iconButton}
          aria-label={action.label}
          title={action.label}
        >
          <AppIcon name={action.icon} />
        </button>
      ))}
    </div>
  )
}