import type { iBXRestV3FieldMetadata } from '../../../base/field-metadata'

/** Результат note.document.search.field.get. */
export interface iBXRestNoteDocumentSearchFieldGetResult {
  item: iBXRestV3FieldMetadata
}

/** Параметры note.document.search.field.list. */
export interface iBXRestParamNoteDocumentSearchFieldList {
  select?: string[]
}

/** Результат note.document.search.field.list. */
export interface iBXRestNoteDocumentSearchFieldListResult {
  items: iBXRestV3FieldMetadata[]
}
