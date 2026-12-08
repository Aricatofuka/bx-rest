import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSaleShipmentitemShipmentItem {
  basketId: number
  dateInsert: string
  id: number
  orderDeliveryId: number
  quantity: number
  reservedQuantity: number
  xmlId: string
}

/** Параметры sale.shipmentItem.add. */
export interface iBXRestParamSaleShipmentItemAdd {
  fields: {
    orderDeliveryId: number
    basketId: number
    quantity: number
    xmlId?: string
  }
}

/** Результат sale.shipmentItem.add. */
export interface iBXRestSaleShipmentItemAddResult {
  shipmentItem: {
    basketId: number
    dateInsert: string | null
    id: number
    orderDeliveryId: number
    quantity: number
    reservedQuantity: number
    xmlId: string
  }
}

/** Результат sale.shipmentItem.get. */
export interface iBXRestSaleShipmentItemGetResult {
  shipmentItem: iBXRestSaleShipmentitemShipmentItem
}

/** Результат sale.shipmentItem.getFields. */
export interface iBXRestSaleShipmentItemGetFieldsResult {
  shipmentItem: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.shipmentItem.list. */
export interface iBXRestParamSaleShipmentItemList {
  select?: string[]
  filter?: {
    '<id'?: number
    '@orderDeliveryId'?: number[]
    basketId?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.shipmentItem.list. */
export interface iBXRestSaleShipmentItemListResult {
  shipmentItems: {
    basketId?: number
    dateInsert?: string | null
    id?: number
    orderDeliveryId?: number
    quantity?: number
    reservedQuantity?: number
    xmlId?: string
  }[]
}

/** Параметры sale.shipmentItem.update. */
export interface iBXRestParamSaleShipmentItemUpdate {
  id: number
  fields: {
    quantity: number
    xmlId?: string
  }
}
