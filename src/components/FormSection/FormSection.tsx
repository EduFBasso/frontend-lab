import styles from './FormSection.module.css'

type FormSectionProps = {
  title: string
  description?: string
  tone?: 'primary' | 'secondary'
  children: React.ReactNode
}

export function FormSection({
  title,
  description,
  tone = 'primary',
  children,
}: FormSectionProps) {
  return (
    <section className={tone === 'secondary' ? `${styles.section} ${styles.secondary}` : styles.section}>
      <header className={styles.header}>
        <span className={styles.eyebrow}>{tone === 'primary' ? 'Sessao A' : 'Sessao B'}</span>
        <h3>{title}</h3>
        {description ? <p>{description}</p> : null}
      </header>
      <div className={styles.content}>{children}</div>
    </section>
  )
}