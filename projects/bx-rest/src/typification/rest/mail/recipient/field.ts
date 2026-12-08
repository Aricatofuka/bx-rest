import type { iBXRestV3FieldMetadata } from '../../base/field-metadata'

/** Результат mail.recipient.field.get. */
export interface iBXRestMailRecipientFieldGetResult {
  item: iBXRestV3FieldMetadata
}

/** Параметры mail.recipient.field.list. */
export interface iBXRestParamMailRecipientFieldList {
  select?: string[]
}

/** Результат mail.recipient.field.list. */
export interface iBXRestMailRecipientFieldListResult {
  items: iBXRestV3FieldMetadata[]
}
