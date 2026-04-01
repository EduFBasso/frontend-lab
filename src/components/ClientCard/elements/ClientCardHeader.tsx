import { AvatarSlot } from '../../media/AvatarSlot/AvatarSlot'
import styles from '../ClientCard.module.css'

type ClientCardHeaderProps = {
  name: string
  subtitle: string
  avatarSrc?: string
  surface?: 'light' | 'dark'
}

export function ClientCardHeader({
  name,
  subtitle,
  avatarSrc,
  surface = 'light',
}: ClientCardHeaderProps) {
  return (
    <div className={styles.identity}>
      <AvatarSlot name={name} imageSrc={avatarSrc} surface={surface} />
      <div>
        <p className={styles.kicker}>Cliente</p>
        <h3>{name}</h3>
        <p className={styles.subtitle}>{subtitle}</p>
      </div>
    </div>
  )
}