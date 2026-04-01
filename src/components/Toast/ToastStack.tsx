import { AppIcon, type IconName } from '../icons/AppIcon'
import styles from './ToastStack.module.css'

type ToastTone = 'info' | 'success' | 'warning' | 'error'

type ToastMessage = {
  id: string
  title: string
  description: string
  tone: ToastTone
}

type ToastStackProps = {
  messages: ToastMessage[]
  onDismiss: (id: string) => void
}

const toneIconMap: Record<ToastTone, IconName> = {
  info: 'eye1',
  success: 'check',
  warning: 'alert',
  error: 'x',
}

export function ToastStack({ messages, onDismiss }: ToastStackProps) {
  return (
    <div className={styles.stack} aria-live="polite">
      {messages.map((message) => (
        <article
          key={message.id}
          className={[styles.toast, styles[message.tone]].join(' ')}
          role="status"
        >
          <span className={styles.icon} aria-hidden="true">
            <AppIcon name={toneIconMap[message.tone]} size={16} />
          </span>

          <div className={styles.content}>
            <strong>{message.title}</strong>
            <p>{message.description}</p>
          </div>

          <button
            type="button"
            className={styles.close}
            aria-label="Fechar aviso"
            onClick={() => onDismiss(message.id)}
          >
            <AppIcon name="x" size={14} />
          </button>
        </article>
      ))}
    </div>
  )
}