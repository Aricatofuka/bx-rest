import type { iBXRestFieldMetadata } from '../../base/field-metadata'
import type { iBXRestParamSort } from '../../base/sort'

export interface iBXRestCatalogDocumentElement {
  amount: number | null
  docId: number
  elementId: number | null
  id: number
  purchasingPrice: number | null
  storeFrom: number | null
  storeTo: number | null
}

/** Параметры catalog.document.element.add. */
export interface iBXRestParamCatalogDocumentElementAdd {
  fields: {
    docId: number
    elementId?: number
    storeFrom?: number
    storeTo?: number
    amount?: number
    purchasingPrice?: number
  }
}

/** Результат catalog.document.element.add. */
export interface iBXRestCatalogDocumentElementAddResult {
  documentElement: iBXRestCatalogDocumentElement
}

/** Результат catalog.document.element.getFields. */
export interface iBXRestCatalogDocumentElementGetFieldsResult {
  documentElement: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.document.element.list. */
export interface iBXRestParamCatalogDocumentElementList {
  select?: string[]
  filter?: {
    docId?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.document.element.list. */
export interface iBXRestCatalogDocumentElementListResult {
  documentElements: {
    amount?: number | null
    docId?: number
    elementId?: number | null
    id?: number
    storeFrom?: number | null
    storeTo?: number | null
  }[]
}

/** Параметры catalog.document.element.update. */
export interface iBXRestParamCatalogDocumentElementUpdate {
  id: number
  fields: {
    storeFrom?: number
    storeTo?: number
    amount?: number
    purchasingPrice?: number
  }
}
