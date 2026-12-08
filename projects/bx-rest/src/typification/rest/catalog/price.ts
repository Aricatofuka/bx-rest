import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestCatalogPrice {
  catalogGroupId: number
  currency: string
  extraId: number | null
  id: number
  price: number
  productId: number
  quantityFrom: number | null
  quantityTo: number | null
  timestampX: string | null
  priceScale?: number
}

/** Параметры catalog.price.add. */
export interface iBXRestParamCatalogPriceAdd {
  fields: {
    productId: number
    catalogGroupId: number
    price: number
    currency: string
    extraId?: number
    quantityFrom?: number
    quantityTo?: number
  }
}

/** Результат catalog.price.add. */
export interface iBXRestCatalogPriceAddResult {
  price: {
    catalogGroupId: number
    currency: string
    extraId: number | null
    id: number
    price: number
    priceScale: number
    productId: number
    quantityFrom: number | null
    quantityTo: number | null
    timestampX: string
  }
}

/** Результат catalog.price.get. */
export interface iBXRestCatalogPriceGetResult {
  price: iBXRestCatalogPrice
}

/** Результат catalog.price.getFields. */
export interface iBXRestCatalogPriceGetFieldsResult {
  price: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.price.list. */
export interface iBXRestParamCatalogPriceList {
  select?: string[]
  filter?: {
    productId?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.price.list. */
export interface iBXRestCatalogPriceListResult {
  prices: {
    catalogGroupId?: number
    currency?: string
    extraId?: number | null
    id?: number
    price?: number
    productId?: number
    quantityFrom?: number | null
    quantityTo?: number | null
    timestampX?: string | null
    priceScale?: number
  }[]
}

/** Параметры catalog.price.modify. */
export interface iBXRestParamCatalogPriceModify {
  fields: {
    product: {
      id: number
      prices: {
        id?: number
        catalogGroupId: number
        price: number
        currency: string
      }[]
    }
  }
}

/** Результат catalog.price.modify. */
export interface iBXRestCatalogPriceModifyResult {
  prices: {
    catalogGroupId: number
    currency: string
    extraId: string | null
    id: number
    price: number
    priceScale: number
    productId: number
    quantityFrom: number | null
    quantityTo: number | null
    timestampX: string | null
  }[]
}

/** Параметры catalog.price.update. */
export interface iBXRestParamCatalogPriceUpdate {
  id: number
  fields: {
    price?: number
    currency?: string
    extraId?: number
    quantityFrom?: number
    quantityTo?: number
  }
}
