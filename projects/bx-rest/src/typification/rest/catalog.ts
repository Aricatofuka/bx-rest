import { iBXRestPagination } from './base/api-pagination-bx'
import type { iBXRestParamSort } from './base/sort'
import type { iBXRestYesNo } from './base/yes-no'

/** Parameters for catalog methods that read one item by ID. */
export interface iBXRestParamCatalogGet {
  id: number
}

/** Parameters for catalog methods that describe fields based on a filter. */
export interface iBXRestParamCatalogFieldsByFilterFilter extends Record<string, unknown> {
  iblockId: number
}

export interface iBXRestParamCatalogFieldsByFilter {
  filter: iBXRestParamCatalogFieldsByFilterFilter
}

/** Поля товара. Битрикс24 требует `id` и `iblockId` в любом порядке. */
export type iBXRestCatalogRequiredSelect = string[]

export interface iBXRestParamCatalogProductList extends iBXRestPagination {
  select: iBXRestCatalogRequiredSelect
  filter: iBXRestParamCatalogFieldsByFilterFilter
  order?: Record<string, iBXRestParamSort>
}

export interface iBXRestParamCatalogSectionList extends iBXRestPagination {
  select?: string[]
  filter: {
    iblockId: number
    id?: number | number[]
    iblockSectionId?: number | number[]
    name?: string | string[]
    code?: string | string[]
    xmlId?: string | string[]
    active?: iBXRestYesNo | iBXRestYesNo[]
    [condition: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
}

export interface iBXRestParamCatalogProductImageList {
  productId: number
  select?: ('id' | 'name' | 'productId' | 'type' | 'createTime' | 'downloadUrl' | 'detailUrl')[]
}

export interface iBXRestParamCatalogProductPropertySectionGet {
  propertyId: number
}

export interface iBXRestParamCatalogUserFieldDocumentList
  extends iBXRestPagination, Record<string, unknown> {
  select: ['documentType', ...string[]]
  filter: { documentType: string } & Record<string, unknown>
  order?: Record<string, 'ASC' | 'DESC' | 'asc' | 'desc'>
}

/** Одиночное значение свойства товара. Для множественного свойства передаётся массив. */
export type iBXRestCatalogPropertyValue =
  | string
  | number
  | { value: unknown; valueId?: number | string }

export type * from './catalog/catalog'
export type * from './catalog/document'
export type * from './catalog/document/element'
export type * from './catalog/documentcontractor'
export type * from './catalog/enum'
export type * from './catalog/extra'
export type * from './catalog/measure'
export type * from './catalog/price'
export type * from './catalog/pricetype'
export type * from './catalog/pricetypegroup'
export type * from './catalog/pricetypelang'
export type * from './catalog/product'
export type * from './catalog/product/offer'
export type * from './catalog/product/service'
export type * from './catalog/product/sku'
export type * from './catalog/productimage'
export type * from './catalog/productproperty'
export type * from './catalog/productpropertyenum'
export type * from './catalog/productpropertyfeature'
export type * from './catalog/productpropertysection'
export type * from './catalog/ratio'
export type * from './catalog/roundingrule'
export type * from './catalog/section'
export type * from './catalog/store'
export type * from './catalog/storeproduct'
export type * from './catalog/userfield/document'
export type * from './catalog/vat'
