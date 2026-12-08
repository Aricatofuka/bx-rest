import type { iBXRestV3FieldMetadata } from '../../../base/field-metadata'

/** Результат note.document.tree.field.get. */
export interface iBXRestNoteDocumentTreeFieldGetResult {
  item: iBXRestV3FieldMetadata
}

/** Параметры note.document.tree.field.list. */
export interface iBXRestParamNoteDocumentTreeFieldList {
  select?: string[]
}

/** Результат note.document.tree.field.list. */
export interface iBXRestNoteDocumentTreeFieldListResult {
  items: iBXRestV3FieldMetadata[]
}
