import { useEffect, useMemo, useRef, useState } from 'react'
import { AppIcon } from '../icons/AppIcon'
import styles from './DropdownCreatableBasic.module.css'

type DropdownCreatableBasicProps = {
  label: string
  value?: string
  options: string[]
  placeholder?: string
  hint?: string
  onChange: (value: string) => void
  onCreate: (value: string) => void
}

export function DropdownCreatableBasic({
  label,
  value,
  options,
  placeholder,
  hint,
  onChange,
  onCreate,
}: DropdownCreatableBasicProps) {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const rootRef = useRef<HTMLDivElement | null>(null)

  const normalizedQuery = query.trim().toLowerCase()
  const filteredOptions = useMemo(
    () =>
      options.filter((option) =>
        option.toLowerCase().includes(normalizedQuery),
      ),
    [options, normalizedQuery],
  )

  const canCreate =
    query.trim().length > 0 &&
    !options.some((option) => option.toLowerCase() === normalizedQuery)

  useEffect(() => {
    if (!isOpen) {
      setActiveIndex(-1)
      return
    }

    if (filteredOptions.length === 0) {
      setActiveIndex(-1)
      return
    }

    setActiveIndex(0)
  }, [isOpen, filteredOptions])

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const root = rootRef.current
      if (!root) {
        return
      }
      if (root.contains(event.target as Node)) {
        return
      }
      setIsOpen(false)
      setQuery('')
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])

  return (
    <div className={styles.field} ref={rootRef}>
      <label className={styles.label}>{label}</label>

      <div className={styles.shell}>
        <div className={styles.searchBox}>
          <span className={styles.leadingIcon} aria-hidden="true">
            <AppIcon name="eye1" size={16} />
          </span>
          <input
            className={styles.input}
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(event) => {
              setQuery(event.target.value)
              setIsOpen(true)
            }}
            onKeyDown={(event) => {
              if (!isOpen && event.key === 'ArrowDown') {
                event.preventDefault()
                setIsOpen(true)
                return
              }

              if (!isOpen) {
                return
              }

              if (event.key === 'ArrowDown') {
                event.preventDefault()
                setActiveIndex((current) =>
                  filteredOptions.length === 0
                    ? -1
                    : Math.min(current + 1, filteredOptions.length - 1),
                )
                return
              }

              if (event.key === 'ArrowUp') {
                event.preventDefault()
                setActiveIndex((current) =>
                  filteredOptions.length === 0
                    ? -1
                    : Math.max(current - 1, 0),
                )
                return
              }

              if (event.key === 'Escape') {
                event.preventDefault()
                setIsOpen(false)
                setQuery('')
                return
              }

              if (event.key === 'Enter') {
                event.preventDefault()

                if (filteredOptions.length > 0) {
                  const next =
                    activeIndex >= 0 ? filteredOptions[activeIndex] : filteredOptions[0]
                  onChange(next)
                  setIsOpen(false)
                  setQuery('')
                  return
                }

                if (canCreate) {
                  const nextLabel = query.trim()
                  onCreate(nextLabel)
                  onChange(nextLabel)
                  setIsOpen(false)
                  setQuery('')
                }
              }
            }}
            placeholder={placeholder}
          />
        </div>

        {value ? (
          <div className={styles.currentValue}>
            <span className={styles.currentLabel}>Selecionado</span>
            <strong>{value}</strong>
          </div>
        ) : null}

        {isOpen ? (
          <div className={styles.menu}>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <button
                  key={option}
                  type="button"
                  className={[
                    styles.option,
                    value === option ? styles.optionActive : '',
                    index === activeIndex ? styles.optionKeyboardActive : '',
                  ].join(' ')}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    onChange(option)
                    setIsOpen(false)
                    setQuery('')
                  }}
                >
                  <span>{option}</span>
                  {value === option ? <AppIcon name="star" size={14} /> : null}
                </button>
              ))
            ) : (
              <div className={styles.emptyState}>Nenhum item encontrado para esta busca.</div>
            )}

            {canCreate ? (
              <button
                type="button"
                className={styles.createButton}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  const nextLabel = query.trim()
                  onCreate(nextLabel)
                  onChange(nextLabel)
                  setIsOpen(false)
                  setQuery('')
                }}
              >
                <AppIcon name="edit" size={14} />
                <span>Criar "{query.trim()}"</span>
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      {hint ? <span className={styles.hint}>{hint}</span> : null}
    </div>
  )
}