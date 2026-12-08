/** Результат note.document.search.list. */
export interface iBXRestNoteDocumentSearchListResult {
  hasMore: boolean
  items: {
    collectionId: number | null
    documentId: number
    score: number
    sharedAccess: boolean
    snippet: string
    title: string
  }[]
}
