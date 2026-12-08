/** Результат note.document.tree.list. */
export interface iBXRestNoteTreeNode {
  id: number
  collectionId: number
  parentId: number | null
  title: string
  position: number
  children: iBXRestNoteTreeNode[]
}

/** Результат note.document.tree.list. */
export interface iBXRestNoteDocumentTreeListResult {
  items: iBXRestNoteTreeNode[]
  truncated?: boolean
}
