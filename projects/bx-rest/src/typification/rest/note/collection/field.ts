import type { iBXRestV3FieldMetadata } from '../../base/field-metadata'

/** Результат note.collection.field.get. */
export interface iBXRestNoteCollectionFieldGetResult {
  item: iBXRestV3FieldMetadata
}

/** Параметры note.collection.field.list. */
export interface iBXRestParamNoteCollectionFieldList {
  select?: string[]
}

/** Результат note.collection.field.list. */
export interface iBXRestNoteCollectionFieldListResult {
  items: iBXRestV3FieldMetadata[]
}
