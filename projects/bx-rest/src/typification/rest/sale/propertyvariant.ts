import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSalePropertyvariantPropertyVariant {
  description: string
  id: number
  name: string
  orderPropsId: number
  sort: number
  value: string
}

/** Параметры sale.propertyVariant.add. */
export interface iBXRestParamSalePropertyVariantAdd {
  fields: {
    orderPropsId: number
    name: string
    value: string
    sort?: number
    description?: string
  }
}

/** Результат sale.propertyVariant.add. */
export interface iBXRestSalePropertyVariantAddResult {
  propertyVariant: iBXRestSalePropertyvariantPropertyVariant
}

/** Результат sale.propertyVariant.getFields. */
export interface iBXRestSalePropertyVariantGetFieldsResult {
  propertyVariant: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.propertyVariant.list. */
export interface iBXRestParamSalePropertyVariantList {
  select?: string[]
  filter?: {
    '>=id'?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.propertyVariant.list. */
export interface iBXRestSalePropertyVariantListResult {
  propertyVariants: {
    description?: string
    id?: number
    name?: string
    orderPropsId?: number
    sort?: number
    value?: string
  }[]
}

/** Параметры sale.propertyVariant.update. */
export interface iBXRestParamSalePropertyVariantUpdate {
  id: number
  fields: {
    name: string
    value: string
    sort?: number
    description?: string
  }
}
