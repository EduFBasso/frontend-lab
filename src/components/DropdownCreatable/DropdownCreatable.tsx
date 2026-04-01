import { useEffect, useMemo, useRef, useState } from 'react'
import { AppIcon } from '../icons/AppIcon'
import styles from './DropdownCreatable.module.css'

export type DropdownOption = {
  id: string
  label: string
  editable?: boolean
  deletable?: boolean
}

type DropdownCreatableProps = {
  label: string
  value?: string
  options: DropdownOption[]
  placeholder?: string
  hint?: string
  searchMinChars?: number
  onChange: (value: string) => void
  onCreate: (value: string) => void
  onUpdate: (id: string, label: string) => void
  onDelete: (id: string) => void
}

export function DropdownCreatable({
  label,
  value,
  options,
  placeholder,
  hint,
  searchMinChars = 0,
  onChange,
  onCreate,
  onUpdate,
  onDelete,
}: DropdownCreatableProps) {
  const [query, setQuery] = useState('')
  const [isEditingSelected, setIsEditingSelected] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [editingValue, setEditingValue] = useState('')
  const rootRef = useRef<HTMLDivElement | null>(null)

  const selectedOption = options.find((option) => option.id === value)
  const selectedLabel = selectedOption?.label ?? ''
  const selectedIsEditable = Boolean(selectedOption?.editable !== false)
  const selectedIsDeletable = Boolean(selectedOption?.deletable !== false)
  const inputValue = isEditingSelected
    ? editingValue
    : isFocused
      ? query
      : selectedLabel

  const normalizedQuery = query.trim().toLowerCase()
  const filteredOptions = useMemo(
    () => {
      if (normalizedQuery.length < searchMinChars) {
        return options
      }

      return options.filter((option) =>
        option.label.toLowerCase().includes(normalizedQuery),
      )
    },
    [options, normalizedQuery],
  )

  const hasExactMatch = options.some(
    (option) => option.label.toLowerCase() === normalizedQuery,
  )

  const canCreate =
    query.trim().length > 0 &&
    !hasExactMatch

  const hasDraft =
    !isEditingSelected &&
    isFocused &&
    query.trim().length > 0 &&
    normalizedQuery !== selectedLabel.toLowerCase()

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
      setIsFocused(false)
      if (!isEditingSelected) {
        setQuery('')
      }
    }

    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [isEditingSelected])

  const handleConfirmDraft = () => {
    const trimmed = query.trim()
    if (!trimmed) {
      return
    }

    const exact = options.find(
      (option) => option.label.toLowerCase() === trimmed.toLowerCase(),
    )

    if (exact) {
      onChange(exact.id)
      setQuery('')
      setIsOpen(false)
      return
    }

    onCreate(trimmed)
    setQuery('')
    setIsOpen(false)
  }

  return (
    <div className={styles.field} ref={rootRef}>
      <label className={styles.label}>{label}</label>

      <div className={styles.shell}>
        <div className={styles.searchBox}>
          <span className={styles.leadingIcon} aria-hidden="true">
            <AppIcon name="eye1" size={16} />
          </span>
          <input
            className={
              value ? `${styles.input} ${styles.inputWithActions}` : styles.input
            }
            value={inputValue}
            onFocus={() => {
              setIsFocused(true)
              setIsOpen(true)
              if (!isEditingSelected) {
                setQuery('')
              }
            }}
            onChange={(event) => {
              if (isEditingSelected) {
                setEditingValue(event.target.value)
                return
              }
              setQuery(event.target.value)
              setIsOpen(true)
            }}
            onKeyDown={(event) => {
              if (!isOpen && event.key === 'ArrowDown') {
                event.preventDefault()
                setIsOpen(true)
                return
              }

              if (event.key === 'Escape') {
                event.preventDefault()
                setIsOpen(false)
                if (!isEditingSelected) {
                  setQuery('')
                }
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

              if (event.key === 'Enter') {
                event.preventDefault()

                if (isEditingSelected) {
                  const nextValue = editingValue.trim()
                  if (!nextValue || !selectedOption) {
                    return
                  }
                  onUpdate(selectedOption.id, nextValue)
                  setIsEditingSelected(false)
                  setEditingValue('')
                  setIsOpen(false)
                  return
                }

                if (hasDraft) {
                  handleConfirmDraft()
                  return
                }

                if (filteredOptions.length > 0) {
                  const next =
                    activeIndex >= 0 ? filteredOptions[activeIndex] : filteredOptions[0]
                  onChange(next.id)
                  setQuery('')
                  setIsOpen(false)
                }
              }
            }}
            placeholder={placeholder}
          />

          {value ? (
            <div className={styles.inputActions}>
              {isEditingSelected ? (
                <>
                  <button
                    type="button"
                    className={`${styles.iconAction} ${styles.inputActionConfirm}`}
                    aria-label="Salvar alteracao"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                      const nextValue = editingValue.trim()
                      if (!nextValue || !selectedOption) {
                        return
                      }
                      onUpdate(selectedOption.id, nextValue)
                      setIsEditingSelected(false)
                      setEditingValue('')
                        setIsOpen(false)
                    }}
                  >
                    <AppIcon name="check" size={14} />
                  </button>
                  <button
                    type="button"
                    className={`${styles.iconAction} ${styles.inputActionCancel}`}
                    aria-label="Cancelar edicao"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => {
                      setIsEditingSelected(false)
                      setEditingValue('')
                    }}
                  >
                    <AppIcon name="x" size={14} />
                  </button>
                </>
              ) : hasDraft ? (
                <button
                  type="button"
                  className={`${styles.iconAction} ${styles.inputActionDraftConfirm}`}
                  aria-label="Salvar novo valor"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={handleConfirmDraft}
                >
                  <AppIcon name="check" size={16} />
                </button>
              ) : (
                <>
                  {selectedIsEditable ? (
                    <button
                      type="button"
                      className={`${styles.iconAction} ${styles.inputActionEdit}`}
                      aria-label={`Editar ${selectedLabel}`}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => {
                        if (!selectedOption) {
                          return
                        }
                        setIsEditingSelected(true)
                        setEditingValue(selectedOption.label)
                        setIsOpen(false)
                      }}
                    >
                      <AppIcon name="edit" size={14} />
                    </button>
                  ) : null}

                  {selectedIsDeletable ? (
                    <button
                      type="button"
                      className={`${styles.iconAction} ${styles.inputActionDelete}`}
                      aria-label={`Excluir ${selectedLabel}`}
                      onMouseDown={(event) => event.preventDefault()}
                      onClick={() => {
                        if (!selectedOption) {
                          return
                        }
                        onDelete(selectedOption.id)
                        onChange('')
                        setQuery('')
                        setIsOpen(false)
                      }}
                    >
                      <AppIcon name="trash" size={14} />
                    </button>
                  ) : null}
                </>
              )}
            </div>
          ) : null}
        </div>

        {isOpen ? (
          <div className={styles.menu}>
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option, index) => (
                <button
                  key={option.id}
                  type="button"
                  className={[
                    styles.option,
                    value === option.id ? styles.optionActive : '',
                    index === activeIndex ? styles.optionKeyboardActive : '',
                  ].join(' ')}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    onChange(option.id)
                    setIsEditingSelected(false)
                    setEditingValue('')
                    setQuery('')
                    setIsOpen(false)
                  }}
                >
                  <span>{option.label}</span>
                  {value === option.id ? <AppIcon name="star" size={14} /> : null}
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
                onClick={handleConfirmDraft}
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