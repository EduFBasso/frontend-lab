import { AppIcon } from '../../icons/AppIcon'
import styles from './AvatarSlot.module.css'

type AvatarSlotProps = {
  name: string
  imageSrc?: string
  surface?: 'light' | 'dark'
}

export function AvatarSlot({
  name,
  imageSrc,
  surface = 'light',
}: AvatarSlotProps) {
  const className = surface === 'dark' ? `${styles.avatar} ${styles.dark}` : styles.avatar

  if (imageSrc) {
    return <img className={className} src={imageSrc} alt={name} />
  }

  return (
    <div className={className} aria-hidden="true">
      <AppIcon name="user" size={20} />
    </div>
  )
}