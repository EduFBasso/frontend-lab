import { AppIcon } from '../icons/AppIcon'
import styles from './AppNavbar.module.css'

type NavbarVariant = 'withStripe' | 'simple' | 'gradient'

type AppNavbarProps = {
  variant?: NavbarVariant
  title: string
  subtitle?: string
}

export function AppNavbar({
  variant = 'withStripe',
  title,
  subtitle,
}: AppNavbarProps) {
  const navClassName = [
    styles.navbar,
    variant === 'simple' ? styles.simple : '',
    variant === 'gradient' ? styles.gradient : '',
  ].join(' ')

  return (
    <header className={styles.wrapper}>
      {variant === 'withStripe' ? <div className={styles.stripe} /> : null}

      <div className={navClassName}>
        <div className={styles.brandBlock}>
          <span className={styles.brandDot} aria-hidden="true" />
          <div>
            <strong className={styles.brandTitle}>ERP Studio</strong>
            <span className={styles.brandSub}>Base Reutilizavel</span>
          </div>
        </div>

        <div className={styles.centerBlock}>
          <strong>{title}</strong>
          {subtitle ? <span>{subtitle}</span> : null}
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.actionButton} aria-label="Pesquisa global">
            <AppIcon name="eye1" size={16} />
          </button>
          <button type="button" className={styles.actionButton} aria-label="Notificacoes">
            <AppIcon name="alert" size={16} />
          </button>
          <button type="button" className={styles.actionButton} aria-label="Perfil">
            <AppIcon name="user" size={16} />
          </button>
        </div>
      </div>
    </header>
  )
}