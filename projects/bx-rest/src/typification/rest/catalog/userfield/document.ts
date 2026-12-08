/** Результат catalog.userfield.document.list. */
export interface iBXRestCatalogUserfieldDocumentListResult {
  documents: {
    documentId?: number
    documentType?: string
    field7097?: string | null
  }[]
}

/** Параметры catalog.userfield.document.update. */
export interface iBXRestParamCatalogUserfieldDocumentUpdate {
  documentId: number
  fields: {
    documentType: string
    fieldN?: unknown
    field7097?: string
  }
}

/** Результат catalog.userfield.document.update. */
export interface iBXRestCatalogUserfieldDocumentUpdateResult {
  document: {
    documentId: number
    documentType: string
    field7097?: string
    [field: string]: unknown
  }
}
