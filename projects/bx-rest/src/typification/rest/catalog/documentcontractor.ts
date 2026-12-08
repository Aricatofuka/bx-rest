import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

/** Параметры catalog.documentcontractor.add. */
export interface iBXRestParamCatalogDocumentcontractorAdd {
  fields: {
    documentId: number
    entityTypeId: number
    entityId: number
  }
}

/** Результат catalog.documentcontractor.add. */
export interface iBXRestCatalogDocumentcontractorAddResult {
  documentContractor: {
    documentId: number
    entityId: number
    entityTypeId: number
    id: number
  }
}

/** Результат catalog.documentcontractor.getFields. */
export interface iBXRestCatalogDocumentcontractorGetFieldsResult {
  documentContractor: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.documentcontractor.list. */
export interface iBXRestParamCatalogDocumentcontractorList {
  select?: string[]
  filter?: {
    documentId?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.documentcontractor.list. */
export interface iBXRestCatalogDocumentcontractorListResult {
  documentContractor: {
    documentId?: number
    id?: number
  }[]
}
