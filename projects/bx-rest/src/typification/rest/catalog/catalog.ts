import type { iBXRestYesNo } from '../base/yes-no'
import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

/** Параметры catalog.catalog.add. */
export interface iBXRestParamCatalogCatalogAdd {
  fields: {
    iblockId: number
    vatId?: number
    subscription?: string
    productIblockId?: number
    skuPropertyId?: number
  }
}

/** Результат catalog.catalog.add. */
export interface iBXRestCatalogCatalogAddResult {
  item: {
    iblockId: number
    iblockTypeId: string
    id: number
    lid: string
    name: string
    productIblockId: number
    skuPropertyId: number
    subscription: iBXRestYesNo
    vatId: number
  }
}

/** Результат catalog.catalog.delete. */
export interface iBXRestCatalogCatalogDeleteResult {
  result: boolean
}

/** Результат catalog.catalog.get. */
export interface iBXRestCatalogCatalogGetResult {
  catalog: {
    iblockId: number
    iblockTypeId: string
    id: number
    lid: string
    name: string
    productIblockId: number | null
    skuPropertyId: number | null
    subscription: iBXRestYesNo
    vatId: number | null
  }
}

/** Результат catalog.catalog.getFields. */
export interface iBXRestCatalogCatalogGetFieldsResult {
  catalog: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.catalog.list. */
export interface iBXRestParamCatalogCatalogList {
  select?: string[]
  filter?: {
    '>=id'?: number
    '@vatId'?: number[]
    productIblockId?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.catalog.list. */
export interface iBXRestCatalogCatalogListResult {
  catalogs: {
    iblockId?: number
    iblockTypeId?: string
    id?: number
    lid?: string
    name?: string
    productIblockId?: number | null
    skuPropertyId?: number | null
    subscription?: iBXRestYesNo
    vatId?: number | null
  }[]
}

/** Параметры catalog.catalog.update. */
export interface iBXRestParamCatalogCatalogUpdate {
  id: number
  fields: {
    vatId?: number
    subscription?: string
    productIblockId?: number
    skuPropertyId?: number
  }
}
