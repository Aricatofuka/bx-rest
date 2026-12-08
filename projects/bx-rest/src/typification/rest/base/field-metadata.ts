/** Метаданные поля в ответах getFields. */
export interface iBXRestFieldMetadata {
  type: string
  isRequired: boolean
  isReadOnly: boolean
  isImmutable: boolean
}

/** Описание поля REST 3.0. Набор свойств зависит от select и описываемого поля. */
export interface iBXRestV3FieldMetadata {
  name?: string
  type?: string
  title?: string
  description?: string | null
  validationRules?: unknown[] | null
  requiredGroups?: string[] | null
  filterable?: boolean
  sortable?: boolean
  editable?: boolean
  editableGroups?: string[] | null
  multiple?: boolean
  elementType?: string | null
}
