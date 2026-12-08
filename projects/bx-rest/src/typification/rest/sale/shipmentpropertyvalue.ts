import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

/** Результат sale.shipmentPropertyValue.get. */
export interface iBXRestSaleShipmentPropertyValueGetResult {
  propertyValue: {
    code: string | null
    id: number
    name: string
    shipmentPropsId: number
    value: string | null
  }
}

/** Результат sale.shipmentPropertyValue.getFields. */
export interface iBXRestSaleShipmentPropertyValueGetFieldsResult {
  propertyValue: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.shipmentPropertyValue.list. */
export interface iBXRestParamSaleShipmentPropertyValueList {
  select?: string[]
  filter?: {
    '@shipmentId'?: number[]
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.shipmentPropertyValue.list. */
export interface iBXRestSaleShipmentPropertyValueListResult {
  propertyValues: {
    code?: string | null
    id?: number
    name?: string
    shipmentId?: number
    shipmentPropsId?: number
    shipmentPropsXmlId?: string
    value?: string
  }[]
}

/** Параметры sale.shipmentPropertyValue.modify. */
export interface iBXRestParamSaleShipmentPropertyValueModify {
  fields: {
    shipment?: {
      id?: number
      propertyValues?: {
        shipmentPropsId?: number
        value?: string
      }[]
    }
    [field: string]: unknown
  }
}

/** Результат sale.shipmentPropertyValue.modify. */
export interface iBXRestSaleShipmentPropertyValueModifyResult {
  propertyValues: {
    code: string | null
    id: number
    name: string
    value: string
  }[]
}
