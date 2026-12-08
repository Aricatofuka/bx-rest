import type { iBXRestV3FieldMetadata } from '../../base/field-metadata'

/** Результат note.document.field.get. */
export interface iBXRestNoteDocumentFieldGetResult {
  item: iBXRestV3FieldMetadata
}

/** Параметры note.document.field.list. */
export interface iBXRestParamNoteDocumentFieldList {
  select?: string[]
}

/** Результат note.document.field.list. */
export interface iBXRestNoteDocumentFieldListResult {
  items: iBXRestV3FieldMetadata[]
}
