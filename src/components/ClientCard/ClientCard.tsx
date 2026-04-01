import { Badge } from '../Badge/Badge'
import { Button } from '../Button/Button'
import { ClientCardActionBar } from './elements/ClientCardActionBar'
import { ClientCardHeader } from './elements/ClientCardHeader'
import { ClientCardInfoRow } from './elements/ClientCardInfoRow'
import styles from './ClientCard.module.css'

type ClientCardProps = {
  name: string
  subtitle: string
  phone: string
  email: string
  lastInteraction: string
  tags: string[]
  avatarSrc?: string
  surface?: 'light' | 'dark'
}

export function ClientCard({
  name,
  subtitle,
  phone,
  email,
  lastInteraction,
  tags,
  avatarSrc,
  surface = 'light',
}: ClientCardProps) {
  return (
    <article className={surface === 'dark' ? `${styles.card} ${styles.dark}` : styles.card}>
      <header className={styles.header}>
        <ClientCardHeader
          name={name}
          subtitle={subtitle}
          avatarSrc={avatarSrc}
          surface={surface}
        />
        <ClientCardActionBar
          actions={[
            { icon: 'edit', label: 'Editar cliente' },
            { icon: 'chat', label: 'Abrir conversa' },
          ]}
        />
      </header>

      <div className={styles.metrics}>
        <ClientCardInfoRow icon="phone" label="Telefone" value={phone} />
        <ClientCardInfoRow icon="email" label="Email" value={email} />
      </div>

      <div className={styles.statusRow}>
        <Badge label="Ativo" tone="success" />
        <Badge label="VIP" tone="neutral" />
      </div>

      <p className={styles.interaction}>{lastInteraction}</p>

      <div className={styles.tagRow}>
        {tags.map((tag) => (
          <span key={tag} className={styles.tag}>
            {tag}
          </span>
        ))}
      </div>

      <footer className={styles.footer}>
        <Button label="Abrir ficha" />
        <Button label="Historico" variant="secondary" />
      </footer>
    </article>
  )
}