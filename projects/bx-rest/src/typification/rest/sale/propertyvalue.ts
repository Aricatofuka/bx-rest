import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

/** Результат sale.propertyValue.get. */
export interface iBXRestSalePropertyValueGetResult {
  propertyValue: {
    code: string
    id: number
    name: string
    orderPropsId: number
    value: string
  }
}

/** Результат sale.propertyValue.getFields. */
export interface iBXRestSalePropertyValueGetFieldsResult {
  propertyValue: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.propertyValue.list. */
export interface iBXRestParamSalePropertyValueList {
  select?: string[]
  filter?: {
    '=code'?: string
    '%value'?: string
    '>orderId'?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.propertyValue.list. */
export interface iBXRestSalePropertyValueListResult {
  propertyValues: {
    code?: string
    id?: number
    name?: string
    orderId?: number
    orderPropsId?: number
    orderPropsXmlId?: string | null
    value?: string
  }[]
}

/** Параметры sale.propertyValue.modify. */
export interface iBXRestParamSalePropertyValueModify {
  fields: {
    order?: {
      id?: number
      propertyValues?: {
        orderPropsId?: number
        value?: string
      }[]
    }
    [field: string]: unknown
  }
}

/** Результат sale.propertyValue.modify. */
export interface iBXRestSalePropertyValueModifyResult {
  propertyValues: {
    code: string
    id: number
    name: string
    orderPropsId: number
    orderPropsXmlId: string | null
    value: string | Record<string, unknown> | {
      contentType: string
      description: string
      externalId: string
      fileName: string
      fileSize: string
      handlerId: null
      height: string
      id: string
      meta: string
      moduleId: string
      originalName: string
      src: string
      subdir: string
      timestampX: string
      versionOriginalId: null
      width: string
    }
  }[]
}
