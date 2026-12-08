import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestCatalogDocument {
  commentary: string | null
  createdBy: number
  currency: string
  dateCreate: string
  dateDocument: string | null
  dateModify: string
  dateStatus: string
  docNumber: string | null
  docType: string
  id: number
  modifiedBy: number
  responsibleId: number | null
  siteId: string
  status: string
  statusBy: number | null
  title: string | null
  total: number | null
}

/** Параметры catalog.document.add. */
export interface iBXRestParamCatalogDocumentAdd {
  fields: {
    docType: string
    currency: string
    responsibleId: number
    title?: string
    docNumber?: string
    dateDocument?: string
    commentary?: string
    total?: number
    siteId?: string
    statusBy?: number
  }
}

/** Результат catalog.document.add. */
export interface iBXRestCatalogDocumentAddResult {
  document: iBXRestCatalogDocument
}

/** Параметры catalog.document.cancelList. */
export interface iBXRestParamCatalogDocumentCancelList {
  documentIds: number[]
}

/** Результат catalog.document.getFields. */
export interface iBXRestCatalogDocumentGetFieldsResult {
  document: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.document.list. */
export interface iBXRestParamCatalogDocumentList {
  select?: string[]
  filter?: {
    docType?: string
    status?: string
    '%title'?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.document.list. */
export interface iBXRestCatalogDocumentListResult {
  documents: {
    dateDocument?: string | null
    docNumber?: string | null
    docType?: string
    id?: number
    status?: string
    title?: string | null
    total?: number | null
  }[]
}

/** Параметры catalog.document.update. */
export interface iBXRestParamCatalogDocumentUpdate {
  id: number
  fields: {
    title?: string
    docNumber?: string
    dateDocument?: string
    commentary?: string
    responsibleId?: number
    total?: number
    siteId?: string
    statusBy?: number
  }
}

/** Результат catalog.document.update. */
export interface iBXRestCatalogDocumentUpdateResult {
  document: iBXRestCatalogDocument | []
}
