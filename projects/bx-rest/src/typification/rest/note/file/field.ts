import type { iBXRestV3FieldMetadata } from '../../base/field-metadata'

/** Результат note.file.field.get. */
export interface iBXRestNoteFileFieldGetResult {
  item: iBXRestV3FieldMetadata
}

/** Параметры note.file.field.list. */
export interface iBXRestParamNoteFileFieldList {
  select?: string[]
}

/** Результат note.file.field.list. */
export interface iBXRestNoteFileFieldListResult {
  items: iBXRestV3FieldMetadata[]
}
