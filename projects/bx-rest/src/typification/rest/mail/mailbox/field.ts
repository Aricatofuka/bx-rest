import type { iBXRestV3FieldMetadata } from '../../base/field-metadata'

/** Результат mail.mailbox.field.get. */
export interface iBXRestMailMailboxFieldGetResult {
  item: iBXRestV3FieldMetadata
}

/** Параметры mail.mailbox.field.list. */
export interface iBXRestParamMailMailboxFieldList {
  select?: string[]
}

/** Результат mail.mailbox.field.list. */
export interface iBXRestMailMailboxFieldListResult {
  items: iBXRestV3FieldMetadata[]
}
