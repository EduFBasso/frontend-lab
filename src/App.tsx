import { useEffect, useState } from 'react'
import { Badge } from './components/Badge/Badge'
import { Button } from './components/Button/Button'
import { CheckboxField } from './components/CheckboxField/CheckboxField'
import { ClientCard } from './components/ClientCard/ClientCard'
import { CheckTile } from './components/CheckTile/CheckTile'
import { DropdownCreatableBasic } from './components/DropdownCreatableBasic/DropdownCreatableBasic'
import {
  DropdownCreatable,
  type DropdownOption,
} from './components/DropdownCreatable/DropdownCreatable'
import { FormSection } from './components/FormSection/FormSection'
import { IconCatalog } from './components/IconCatalog/IconCatalog'
import { InputField } from './components/InputField/InputField'
import { AppNavbar } from './components/Navbar/AppNavbar'
import { RadioGroup } from './components/RadioGroup/RadioGroup'
import { ToastStack } from './components/Toast/ToastStack'
import { AppIcon } from './components/icons/AppIcon'
import { OptionPill } from './components/OptionPill/OptionPill'
import './lab.css'

const themes = [
  { id: 'blue', label: 'Azul' },
  { id: 'green', label: 'Verde' },
  { id: 'pink', label: 'Rosa' },
  { id: 'black', label: 'Preto' },
] as const

const mockClient = {
  name: 'Marina Oliveira',
  subtitle: 'Paciente premium',
  phone: '(11) 99888-1122',
  email: 'marina.oliveira@exemplo.com',
  lastInteraction: 'Consulta confirmada para quarta, 14:30',
  tags: ['WhatsApp ativo', 'Convênio', 'Retorno 7 dias'],
}

type ToastTone = 'info' | 'success' | 'warning' | 'error'

type ToastItem = {
  id: string
  title: string
  description: string
  tone: ToastTone
}

function App() {
  const [theme, setTheme] = useState<(typeof themes)[number]['id']>('blue')
  const [addressType, setAddressType] = useState('Residencial')
  const [anamnesisFlags, setAnamnesisFlags] = useState(['Dor recente', 'Alergia'])
  const [acceptTerms, setAcceptTerms] = useState(true)
  const [sendReminder, setSendReminder] = useState(false)
  const [contactPriority, setContactPriority] = useState('normal')
  const [contactChannelSimple, setContactChannelSimple] = useState('WhatsApp')
  const [contactChannelSimpleOptions, setContactChannelSimpleOptions] = useState([
    'WhatsApp',
    'Instagram',
    'Indicacao',
    'Site',
    'Telefone',
  ])

  const [contactSource, setContactSource] = useState('source-whatsapp')
  const [contactSources, setContactSources] = useState<DropdownOption[]>([
    { id: 'source-whatsapp', label: 'WhatsApp', editable: false, deletable: false },
    { id: 'source-instagram', label: 'Instagram', editable: false, deletable: false },
    { id: 'source-referral', label: 'Indicacao', editable: false, deletable: false },
    { id: 'source-site', label: 'Site', editable: false, deletable: false },
    { id: 'source-phone', label: 'Telefone', editable: false, deletable: false },
  ])
  const [toasts, setToasts] = useState<ToastItem[]>([
    {
      id: 'info-default',
      title: 'Informacao do sistema',
      description: 'Modelo base de toast alinhado ao tema para mensagens gerais.',
      tone: 'info' as const,
    },
    {
      id: 'warning-default',
      title: 'Alerta de agenda',
      description: 'Ha compromissos para revisar nas proximas 2 horas.',
      tone: 'warning' as const,
    },
  ])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleFlag = (value: string) => {
    setAnamnesisFlags((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value],
    )
  }

  const pushToast = (
    tone: ToastTone,
    title: string,
    description: string,
  ) => {
    const id = `toast-${Date.now()}-${Math.random().toString(16).slice(2)}`
    setToasts((current) => [...current, { id, tone, title, description }])
  }

  return (
    <main className="lab-shell">
      <section className="lab-hero">
        <div>
          <p className="eyebrow">ERP Frontend Lab</p>
          <h1>Biblioteca visual para acelerar projetos personalizados.</h1>
          <p className="hero-copy">
            Este ambiente valida temas, estados e componentes antes de entrar no
            backend. A meta aqui e copiar com seguranca, nao improvisar tela por
            tela.
          </p>
        </div>
        <div className="theme-panel" aria-label="Seletor de tema">
          <span className="theme-panel__label">Temas base</span>
          <div className="theme-panel__row">
            {themes.map((option) => (
              <button
                key={option.id}
                type="button"
                className={theme === option.id ? 'theme-chip active' : 'theme-chip'}
                onClick={() => setTheme(option.id)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <p className="theme-panel__hint">
            O tema troca tokens globais sem alterar o JSX dos componentes.
          </p>
        </div>
      </section>

      <section className="lab-grid">
        <article className="lab-panel lab-panel--wide">
          <div className="section-heading">
            <p className="section-kicker">Navegacao</p>
            <h2>Navbar padrao com variacoes</h2>
          </div>

          <div className="navbar-showcase">
            <AppNavbar
              variant="withStripe"
              title="Painel Clinico"
              subtitle="Header com faixa e 3 blocos"
            />
            <AppNavbar
              variant="simple"
              title="Painel Juridico"
              subtitle="Header simples para paginas densas"
            />
            <AppNavbar
              variant="gradient"
              title="Painel Empresarial"
              subtitle="Header em degradê alinhado ao tema"
            />
          </div>
        </article>

        <article className="lab-panel">
          <div className="section-heading">
            <p className="section-kicker">Base</p>
            <h2>Botoes e badges</h2>
          </div>

          <div className="stack-row">
            <Button label="Salvar cliente" />
            <Button label="Enviar alerta" variant="secondary" />
            <Button label="Apagar" variant="danger" />
            <Button label="Sincronizando" isLoading />
          </div>

          <div className="stack-row">
            <Badge label="Ativo" tone="success" />
            <Badge label="Pendente" tone="warning" />
            <Badge label="Atrasado" tone="danger" />
            <Badge label="Interno" tone="neutral" />
          </div>
        </article>

        <article className="lab-panel">
          <div className="section-heading">
            <p className="section-kicker">Icones</p>
            <h2>Modelo nomeado para uso rapido</h2>
          </div>

          <IconCatalog />
        </article>

        <article className="lab-panel">
          <div className="section-heading">
            <p className="section-kicker">Formulario</p>
            <h2>Campos reutilizaveis</h2>
          </div>

          <div className="form-stack">
            <InputField
              label="Nome do cliente"
              placeholder="Digite o nome completo"
              hint="Base para cadastro compartilhado entre clinico, juridico e empresarial."
            />
            <InputField
              label="Telefone"
              defaultValue="(11) 99888-1122"
            />
            <InputField
              label="Observacao"
              placeholder="Campo com erro controlado"
              error="Formato invalido para este teste visual."
            />

            <DropdownCreatableBasic
              label="Canal de contato (basico)"
              value={contactChannelSimple}
              options={contactChannelSimpleOptions}
              placeholder="Pesquisar ou criar canal"
              hint="Componente padrao: pesquisa + criacao rapida, sem edicao ou exclusao."
              onChange={setContactChannelSimple}
              onCreate={(newOption) => {
                setContactChannelSimpleOptions((current) =>
                  current.includes(newOption) ? current : [...current, newOption],
                )
                setContactChannelSimple(newOption)
              }}
            />

            <div className="form-divider" />

            <DropdownCreatable
              label="Origem do contato (avancado)"
              value={contactSource}
              options={contactSources}
              placeholder="Pesquisar, criar, editar ou excluir"
              hint="Componente estilo legal-system: busca real + criacao + edicao + exclusao da lista."
              searchMinChars={1}
              onChange={setContactSource}
              onCreate={(newOption) => {
                const nextId = `source-${newOption.toLowerCase().replace(/\s+/g, '-')}`
                setContactSources((current) =>
                  current.some((item) => item.id === nextId)
                    ? current
                    : [...current, { id: nextId, label: newOption, editable: true, deletable: true }],
                )
                setContactSource(nextId)
              }}
              onUpdate={(id, label) => {
                setContactSources((current) =>
                  current.map((item) => (item.id === id ? { ...item, label } : item)),
                )
              }}
              onDelete={(id) => {
                setContactSources((current) => current.filter((item) => item.id !== id))
              }}
            />
          </div>
        </article>

        <article className="lab-panel">
          <div className="section-heading">
            <p className="section-kicker">Feedback</p>
            <h2>Toast por status</h2>
          </div>

          <div className="stack-row">
            <Button
              label="Info"
              variant="secondary"
              onClick={() =>
                pushToast('info', 'Informacao', 'Atualizacao concluida sem bloqueios.')
              }
            />
            <Button
              label="Sucesso"
              onClick={() =>
                pushToast('success', 'Sucesso', 'Cadastro salvo e sincronizado.')
              }
            />
            <Button
              label="Alerta"
              variant="secondary"
              onClick={() =>
                pushToast('warning', 'Alerta', 'Existem campos opcionais para revisar.')
              }
            />
            <Button
              label="Erro"
              variant="danger"
              onClick={() =>
                pushToast('error', 'Erro', 'Falha ao salvar. Verifique os dados e tente novamente.')
              }
            />
          </div>

          <ToastStack
            messages={toasts}
            onDismiss={(id) => {
              setToasts((current) => current.filter((toast) => toast.id !== id))
            }}
          />
        </article>

        <article className="lab-panel">
          <div className="section-heading">
            <p className="section-kicker">Controles formais</p>
            <h2>Checkbox e RadioGroup</h2>
          </div>

          <div className="form-stack">
            <CheckboxField
              label="Aceite dos termos"
              description="Estado checked padrao para formulario operacional."
              checked={acceptTerms}
              onChange={setAcceptTerms}
            />

            <CheckboxField
              label="Enviar lembrete automatico"
              description="Exemplo de estado desabilitado para regras de perfil."
              checked={sendReminder}
              disabled
              onChange={setSendReminder}
            />

            <CheckboxField
              label="Confirmacao obrigatoria"
              description="Exemplo visual de validacao com erro."
              checked={false}
              error="Voce precisa marcar esta opcao para continuar."
              onChange={() => null}
            />

            <div className="form-divider" />

            <RadioGroup
              label="Prioridade do contato"
              value={contactPriority}
              orientation="horizontal"
              options={[
                { value: 'low', label: 'Baixa' },
                { value: 'normal', label: 'Normal' },
                { value: 'urgent', label: 'Urgente' },
              ]}
              hint="Padrao horizontal para formulários de cadastro rapido."
              onChange={setContactPriority}
            />

            <RadioGroup
              label="Tipo de atendimento"
              value=""
              options={[
                { value: 'presential', label: 'Presencial' },
                { value: 'online', label: 'Online' },
                { value: 'hybrid', label: 'Hibrido', disabled: true },
              ]}
              error="Selecione um tipo de atendimento para prosseguir."
              onChange={() => null}
            />
          </div>
        </article>

        <article className="lab-panel lab-panel--wide">
          <div className="section-heading">
            <p className="section-kicker">Formulario por secoes</p>
            <h2>Padrao clinic-style com duas cores</h2>
          </div>

          <div className="sectioned-form-layout">
            <FormSection
              title="Endereco"
              description="Sessao com tom principal para dados cadastrais e agrupamento de campos."
              tone="primary"
            >
              <div className="form-stack form-stack--compact">
                <InputField label="CEP" defaultValue="01310-100" />
                <InputField label="Rua" defaultValue="Av. Paulista" />
                <div className="two-column-fields">
                  <InputField label="Numero" defaultValue="1000" />
                  <InputField label="Complemento" placeholder="Sala, bloco, andar" />
                </div>
              </div>

              <div className="choice-block">
                <span className="choice-block__label">Tipo do endereco</span>
                <div className="stack-row">
                  {['Residencial', 'Comercial', 'Entrega'].map((item) => (
                    <OptionPill
                      key={item}
                      label={item}
                      isActive={addressType === item}
                      onClick={() => setAddressType(item)}
                    />
                  ))}
                </div>
              </div>
            </FormSection>

            <FormSection
              title="Anamnese"
              description="Sessao secundaria para check buttons, observacoes e variacoes de status."
              tone="secondary"
            >
              <div className="check-grid">
                {['Dor recente', 'Alergia', 'Uso continuo', 'Gestante'].map((item) => (
                  <CheckTile
                    key={item}
                    label={item}
                    isChecked={anamnesisFlags.includes(item)}
                    onClick={() => toggleFlag(item)}
                  />
                ))}
              </div>

              <InputField
                label="Observacoes clinicas"
                placeholder="Registrar detalhes relevantes para o atendimento"
                hint="Este bloco ajuda a padronizar secoes como anamnese, historico ou observacoes juridicas."
              />
            </FormSection>
          </div>
        </article>

        <article className="lab-panel lab-panel--wide">
          <div className="section-heading">
            <p className="section-kicker">Componente complexo</p>
            <h2>ClientCard com subelementos padronizados</h2>
          </div>

          <div className="card-showcase">
            <ClientCard
              name={mockClient.name}
              subtitle={mockClient.subtitle}
              phone={mockClient.phone}
              email={mockClient.email}
              lastInteraction={mockClient.lastInteraction}
              tags={mockClient.tags}
              avatarSrc="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
            />
            <ClientCard
              name={mockClient.name}
              subtitle="Visao dark para cards de destaque"
              phone={mockClient.phone}
              email={mockClient.email}
              lastInteraction="Pagamento vence em 2 dias"
              tags={['Prioritario', 'Financeiro', 'Acompanhamento']}
              surface="dark"
            />
          </div>

          <p className="panel-note">
            Estrutura recomendada: pasta de icones, pasta de avatar e subelementos por componente para copiar com seguranca entre projetos.
          </p>
        </article>

        <article className="lab-panel lab-panel--wide">
          <div className="section-heading">
            <p className="section-kicker">Elementos internos</p>
            <h2>Linhas prontas para montar cards e listas</h2>
          </div>

          <div className="element-list">
            <div className="element-row">
              <span className="element-row__icon">
                <AppIcon name="eye1" size={16} />
              </span>
              <div>
                <strong>Nome do contato</strong>
                <p>Use `eye1` para linha de visualizacao ou destaque de identificacao.</p>
              </div>
            </div>

            <div className="element-row">
              <span className="element-row__icon">
                <AppIcon name="phone" size={16} />
              </span>
              <div>
                <strong>Telefone principal</strong>
                <p>Padrao para contato rapido em cards clinicos, juridicos e empresariais.</p>
              </div>
            </div>

            <div className="element-row">
              <span className="element-row__icon">
                <AppIcon name="money" size={16} />
              </span>
              <div>
                <strong>Status financeiro</strong>
                <p>Aplicar em linha de cobranca, vencimento ou sinalizacao de pagamento.</p>
              </div>
            </div>

            <div className="element-row">
              <span className="element-row__icon">
                <AppIcon name="calendar" size={16} />
              </span>
              <div>
                <strong>Proximo compromisso</strong>
                <p>Mesmo bloco serve para agenda, audiencias, retornos ou tarefas futuras.</p>
              </div>
            </div>
          </div>
        </article>
      </section>
    </main>
  )
}

export default App
