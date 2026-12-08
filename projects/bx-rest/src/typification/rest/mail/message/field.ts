import type { iBXRestV3FieldMetadata } from '../../base/field-metadata'

/** Результат mail.message.field.get. */
export interface iBXRestMailMessageFieldGetResult {
  item: iBXRestV3FieldMetadata
}

/** Параметры mail.message.field.list. */
export interface iBXRestParamMailMessageFieldList {
  select?: string[]
}

/** Результат mail.message.field.list. */
export interface iBXRestMailMessageFieldListResult {
  items: iBXRestV3FieldMetadata[]
}
