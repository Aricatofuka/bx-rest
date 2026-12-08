export interface iBXRestNoteCollectionNextCursor {
  position: number
  id: number
}

/** Параметры note.collection.add. */
export interface iBXRestParamNoteCollectionAdd {
  fields: {
    name: string
    position?: number
  }
}

/** Результат note.collection.add. */
export interface iBXRestNoteCollectionAddResult {
  item: {
    accessLevel: string
    createdAt: string
    createdBy: number
    id: number
    isArchived: boolean
    markdownDescription: string | null
    name: string
    policyLevel: string
    position: number
    state: 'live' | 'archived' | 'trashed'
    updatedAt: string
    updatedBy: number
  }
}

/** Параметры note.collection.archive. */
export interface iBXRestParamNoteCollectionArchive {
  id: number
}

/** Результат note.collection.archive. */
export interface iBXRestNoteCollectionArchiveResult {
  result: boolean
}

export type iBXRestNoteCollectionState = 'live' | 'archived' | 'trashed'

/** Параметры note.collection.list. */
export interface iBXRestParamNoteCollectionList {
  filter?: (
    | [field: 'state', value: iBXRestNoteCollectionState | iBXRestNoteCollectionState[]]
    | [field: 'state', operator: '=', value: iBXRestNoteCollectionState]
    | [field: 'state', operator: 'in', value: iBXRestNoteCollectionState[]]
  )[]
  pagination?: {
    limit?: number
    afterCursor?: iBXRestNoteCollectionNextCursor
  }
  select?: string[]
}

/** Результат note.collection.list. */
export interface iBXRestNoteCollectionListResult {
  items: {
    accessLevel?: string
    createdAt?: string
    createdBy?: number
    id?: number
    isArchived?: boolean
    markdownDescription?: string | null
    name?: string
    policyLevel?: string
    position?: number
    state?: 'live' | 'archived' | 'trashed'
    updatedAt?: string
    updatedBy?: number
  }[]
  nextCursor: iBXRestNoteCollectionNextCursor | null
}

/** Параметры note.collection.update. */
export interface iBXRestParamNoteCollectionUpdate {
  id: number
  fields: {
    name: string
  }
}
