import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

/** Параметры sale.basketItem.add. */
export interface iBXRestParamSaleBasketItemAdd {
  fields: {
    orderId: number
    sort?: number
    productId: number
    price?: number
    basePrice?: number
    discountPrice?: number
    currency: string
    quantity: number
    xmlId?: string
    name?: string
    weight?: number
    dimensions?: string
    measureCode?: string
    measureName?: string
    canBuy?: string
    vatRate?: number
    vatIncluded?: string
    catalogXmlId?: string
    productXmlId?: string
  }
}

/** Результат sale.basketItem.add. */
export interface iBXRestSaleBasketItemAddResult {
  basketItem: {
    basePrice: number
    canBuy: string
    catalogXmlId?: string
    currency: string
    customPrice: string
    dateInsert: string | null
    dateUpdate: string | null
    dimensions?: string
    discountPrice?: number
    id: number
    measureCode?: string
    measureName?: string
    name: string
    orderId: number
    price?: number
    productId: number
    productXmlId?: string
    properties: unknown[]
    quantity: number
    reservations: unknown[]
    sort: number
    vatIncluded?: string
    vatRate: number | null
    weight?: number
    xmlId: string
  }
}

/** Параметры sale.basketItem.addCatalogProduct. */
export interface iBXRestParamSaleBasketItemAddCatalogProduct {
  fields: {
    orderId: number
    productId: number
    quantity: number
    currency: string
    price?: number
    sort?: number
    xmlId?: string
  }
}

/** Результат sale.basketItem.addCatalogProduct. */
export interface iBXRestSaleBasketItemAddCatalogProductResult {
  basketItem: {
    barcodeMulti: string
    basePrice: number
    canBuy: string
    catalogXmlId: string
    currency: string
    customPrice: string
    dateInsert: string | null
    dateUpdate: string | null
    dimensions: string
    discountPrice: number
    id: number
    measureCode: string
    measureName: string
    name: string
    orderId: number
    price: number
    productId: number
    productXmlId: string
    properties: Record<string, unknown>[]
    quantity: number
    reservations: Record<string, unknown>[]
    sort: number
    type: number
    vatIncluded: string
    vatRate: number | null
    weight: number
    xmlId: string
  }
}

/** Результат sale.basketItem.get. */
export interface iBXRestSaleBasketItemGetResult {
  basketItem: {
    basePrice: number
    canBuy: string
    catalogXmlId: string
    currency: string
    customPrice: string
    dateInsert: string | null
    dateUpdate: string | null
    dimensions: string
    discountPrice: number
    id: number
    measureCode: string
    measureName: string
    name: string
    orderId: number
    price: number
    productId: number
    productXmlId: string
    properties: unknown[]
    quantity: number
    reservations: unknown[]
    sort: number
    vatIncluded: string
    vatRate: number | null
    weight: number
    xmlId: string
    barcodeMulti?: string
    type?: null
  }
}

/** Результат sale.basketItem.getFields. */
export interface iBXRestSaleBasketItemGetFieldsResult {
  basketItem: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.basketItem.list. */
export interface iBXRestParamSaleBasketItemList {
  select?: string[]
  filter?: {
    '@orderId'?: number[]
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.basketItem.list. */
export interface iBXRestSaleBasketItemListResult {
  basketItems: {
    basePrice?: number
    canBuy?: string
    catalogXmlId?: string
    currency?: string
    customPrice?: string
    dateInsert?: string | null
    dateUpdate?: string | null
    dimensions?: string
    discountPrice?: number
    id?: number
    measureCode?: string
    measureName?: string
    name?: string
    orderId?: number
    price?: number
    productId?: number
    productXmlId?: string
    properties?: unknown[]
    quantity?: number
    reservations?: unknown[]
    sort?: number
    vatIncluded?: string
    vatRate?: number | null
    weight?: number
    xmlId?: string
    barcodeMulti?: string
    type?: null
  }[]
}

/** Параметры sale.basketItem.update. */
export interface iBXRestParamSaleBasketItemUpdate {
  id: number
  fields: {
    quantity: number
    sort?: number
    price?: number
    basePrice?: number
    discountPrice?: number
    xmlId?: string
    name?: string
    weight?: number
    dimensions?: string
    measureCode?: unknown
    measureName?: unknown
    canBuy?: string
    vatRate?: number
    vatIncluded?: string
  }
}

/** Результат sale.basketItem.update. */
export interface iBXRestSaleBasketItemUpdateResult {
  basketItem: {
    barcodeMulti: string
    basePrice: number
    canBuy: string
    catalogXmlId: string
    currency: string
    customPrice: string
    dateInsert: string | null
    dateUpdate: string | null
    dimensions: string
    discountPrice: number
    id: number
    measureCode: string
    measureName: string
    name: string
    orderId: number
    price: number
    productId: number
    productXmlId: string
    properties: unknown[]
    quantity: number
    reservations: unknown[]
    sort: number
    type: string | null
    vatIncluded: string
    vatRate: number | null
    weight: number
    xmlId: string
  }
}

/** Параметры sale.basketItem.updateCatalogProduct. */
export interface iBXRestParamSaleBasketItemUpdateCatalogProduct {
  id: number
  fields: {
    quantity: number
    price?: number
    sort?: number
    xmlId?: string
  }
}

/** Результат sale.basketItem.updateCatalogProduct. */
export interface iBXRestSaleBasketItemUpdateCatalogProductResult {
  basketItem: {
    barcodeMulti: string
    basePrice: number
    canBuy: string
    catalogXmlId: string
    currency: string
    customPrice: string
    dateInsert: string | null
    dateUpdate: string | null
    dimensions: string
    discountPrice: number
    id: number
    measureCode: string
    measureName: string
    name: string
    orderId: number
    price: number
    productId: number
    productXmlId: string
    properties: {
      basketId: number
      code: string
      id: number
      name: string
      sort: number
      value: string
      xmlId: string
    }[]
    quantity: number
    reservations: {
      basketId: number
      dateReserve: string
      dateReserveEnd: string
      id: number
      quantity: number
      reservedBy: number | null
      storeId: number
    }[]
    sort: number
    type: number | null
    vatIncluded: string
    vatRate: number | null
    weight: number
    xmlId: string
  }
}
