import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

/** Результат catalog.storeProduct.get. */
export interface iBXRestCatalogStoreProductGetResult {
  storeProduct: {
    amount: number | null
    id: number
    productId: number
    quantityReserved: number | null
    storeId: number
  }
}

/** Результат catalog.storeProduct.getFields. */
export interface iBXRestCatalogStoreProductGetFieldsResult {
  storeProduct: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.storeProduct.list. */
export interface iBXRestParamCatalogStoreProductList {
  select?: string[]
  filter?: {
    productId?: number
    '>amount'?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.storeProduct.list. */
export interface iBXRestCatalogStoreProductListResult {
  storeProducts: {
    amount?: number | null
    id?: number
    productId?: number
    quantityReserved?: number | null
    storeId?: number
  }[]
}
