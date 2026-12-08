/** Параметры note.document.add. */
export interface iBXRestParamNoteDocumentAdd {
  fields: {
    collectionId: number
    title: string
    parentId?: number
    markdown?: string
  }
}

/** Результат note.document.add. */
export interface iBXRestNoteDocumentAddResult {
  item: {
    collectionId: number
    contentUpdatedAt: string
    createdAt: string
    createdBy: number
    id: number
    isArchived: boolean
    isOrphan: boolean
    isTrashed: boolean
    markdown: string
    parentId: number | null
    position: number
    state: 'live' | 'archived' | 'trashed'
    title: string
    updatedAt: string
    updatedBy: number
  }
}

/** Параметры note.document.archive. */
export interface iBXRestParamNoteDocumentArchive {
  id: number
}

/** Результат note.document.archive. */
export interface iBXRestNoteDocumentArchiveResult {
  result: boolean
}

/** Результат note.document.get. */
export interface iBXRestNoteDocumentGetResult {
  item: {
    collectionId: number | null
    contentUpdatedAt: string
    createdAt: string
    createdBy: number
    id: number
    isArchived: boolean
    isOrphan: boolean
    isTrashed: boolean
    markdown: string
    parentId: number | null
    position: number
    state: 'live' | 'archived' | 'trashed'
    title: string
    updatedAt: string
    updatedBy: number
  }
}

/** Параметры note.document.update. */
export interface iBXRestParamNoteDocumentUpdate {
  id: number
  fields: {
    title?: string
    markdown?: string
  }
  overwrite?: boolean
}
