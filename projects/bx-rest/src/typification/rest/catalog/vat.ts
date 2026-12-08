import type { iBXRestYesNo } from '../base/yes-no'
import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

/** Параметры catalog.vat.add. */
export interface iBXRestParamCatalogVatAdd {
  fields: {
    name: string
    active?: string
    rate: number
    sort?: number
  }
}

/** Результат catalog.vat.add. */
export interface iBXRestCatalogVatAddResult {
  vat: {
    active: string
    id: number
    name: string
    rate: number
    sort: number
    timestampX: string
  }
}

/** Результат catalog.vat.get. */
export interface iBXRestCatalogVatGetResult {
  vat: {
    active: iBXRestYesNo
    id: number
    name: string
    rate: number | null
    sort: number
    timestampX: string | null
  }
}

/** Результат catalog.vat.getFields. */
export interface iBXRestCatalogVatGetFieldsResult {
  vat: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.vat.list. */
export interface iBXRestParamCatalogVatList {
  select?: string[]
  filter?: {
    active?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.vat.list. */
export interface iBXRestCatalogVatListResult {
  vats: {
    active?: iBXRestYesNo
    id?: number
    name?: string
    rate?: number | null
    sort?: number
    timestampX?: string | null
  }[]
}

/** Параметры catalog.vat.update. */
export interface iBXRestParamCatalogVatUpdate {
  id: number
  fields: {
    name: string
    active?: string
    rate: number
    sort?: number
  }
}

/** Результат catalog.vat.update. */
export interface iBXRestCatalogVatUpdateResult {
  vat: {
    active: string
    id: number
    name: string
    rate: number
    sort: number
    timestampX: string | null
  }
}
