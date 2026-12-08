import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestCatalogPricetypePriceType {
  base: string
  createdBy: number
  dateCreate: string | null
  id: number
  modifiedBy: number
  name: string
  sort: number
  timestampX: string | null
  xmlId: string
}

/** Параметры catalog.priceType.add. */
export interface iBXRestParamCatalogPriceTypeAdd {
  fields: {
    name: string
    base?: string
    sort?: number
    xmlId?: string
  }
}

/** Результат catalog.priceType.add. */
export interface iBXRestCatalogPriceTypeAddResult {
  priceType: iBXRestCatalogPricetypePriceType
}

/** Результат catalog.priceType.getFields. */
export interface iBXRestCatalogPriceTypeGetFieldsResult {
  priceType: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.priceType.list. */
export interface iBXRestParamCatalogPriceTypeList {
  select?: string[]
  filter?: {
    modifiedBy?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.priceType.list. */
export interface iBXRestCatalogPriceTypeListResult {
  priceTypes: {
    base?: string
    createdBy?: number
    dateCreate?: string | null
    id?: number
    modifiedBy?: number
    name?: string
    sort?: number
    timestampX?: string | null
    xmlId?: string | null
  }[]
}

/** Параметры catalog.priceType.update. */
export interface iBXRestParamCatalogPriceTypeUpdate {
  id: number
  fields: {
    name?: string
    base?: string
    sort?: number
    xmlId?: string
  }
}
