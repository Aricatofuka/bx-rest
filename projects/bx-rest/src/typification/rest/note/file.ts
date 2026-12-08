/** Параметры note.file.add. */
export interface iBXRestParamNoteFileAdd {
  documentId: number
  fileName: string
  fileContent: string
}

/** Результат note.file.add. */
export interface iBXRestNoteFileAddResult {
  item: {
    assetMarkdown: string
    assetType: string
    documentId: number
    id: number
    mimeType: string
    name: string
    size: number
  }
}
