import type { iBXRestV3FieldMetadata } from '../base/field-metadata'

/** Результат main.eventlog.field.get. */
export interface iBXRestMainEventlogFieldGetResult {
  item: iBXRestV3FieldMetadata
}

/** Параметры main.eventlog.field.list. */
export interface iBXRestParamMainEventlogFieldList {
  select?: string[]
}

/** Результат main.eventlog.field.list. */
export interface iBXRestMainEventlogFieldListResult {
  items: iBXRestV3FieldMetadata[]
}
