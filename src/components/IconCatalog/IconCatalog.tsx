import { AppIcon, iconNames, type IconName } from '../icons/AppIcon'
import styles from './IconCatalog.module.css'

const iconUsage: Record<IconName, string> = {
  alert: 'alertas, risco, pendencias',
  calendar: 'agenda, retorno, vencimento',
  check: 'confirmar, salvar, aprovar',
  chat: 'mensagem, conversa, whatsapp',
  clock: 'horario, duracao, atraso',
  edit: 'editar, alterar cadastro',
  email: 'email, comunicacao, envio',
  eye1: 'visualizar, detalhe, linha do nome',
  file: 'documento, anexo, contrato',
  money: 'financeiro, cobranca, pagamento',
  phone: 'telefone, contato rapido',
  star: 'vip, favorito, destaque',
  trash: 'apagar, exclusao, remover',
  x: 'cancelar, fechar, remover acao',
  user: 'cliente, contato, avatar fallback',
}

export function IconCatalog() {
  return (
    <div className={styles.grid}>
      {iconNames.map((name) => (
        <article key={name} className={styles.card}>
          <div className={styles.preview}>
            <AppIcon name={name} size={20} />
          </div>
          <strong>{name}</strong>
          <span>{iconUsage[name]}</span>
        </article>
      ))}
    </div>
  )
}