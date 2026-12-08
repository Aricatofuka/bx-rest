import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSaleBasketpropertiesBasketProperty {
  basketId: number
  code: string
  id: number
  name: string
  sort: number
  value: string
  xmlId: string
}

/** Параметры sale.basketProperties.add. */
export interface iBXRestParamSaleBasketPropertiesAdd {
  fields: {
    basketId: number
    name: string
    value: string
    code: string
    sort?: number
    xmlId?: string
  }
}

/** Результат sale.basketProperties.add. */
export interface iBXRestSaleBasketPropertiesAddResult {
  basketProperty: {
    basketId: number
    code: string
    id: number
    name: string
    value: string
    xmlId: string
  }
}

/** Результат sale.basketProperties.get. */
export interface iBXRestSaleBasketPropertiesGetResult {
  basketProperty: iBXRestSaleBasketpropertiesBasketProperty
}

/** Результат sale.basketProperties.getFields. */
export interface iBXRestSaleBasketPropertiesGetFieldsResult {
  basketProperties: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.basketProperties.list. */
export interface iBXRestParamSaleBasketPropertiesList {
  select?: string[]
  filter?: {
    basketId?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.basketProperties.list. */
export interface iBXRestSaleBasketPropertiesListResult {
  basketProperties: {
    basketId?: number
    code?: string
    id?: number
    name?: string
    sort?: number
    value?: string
    xmlId?: string
  }[]
}

/** Параметры sale.basketProperties.update. */
export interface iBXRestParamSaleBasketPropertiesUpdate {
  id: number
  fields: {
    name: string
    value: string
    code: string
    sort?: number
    xmlId?: string
  }
}
