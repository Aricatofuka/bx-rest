import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSalePaymentitemshipmentPaymentItemShipment {
  dateInsert: string | null
  id: number
  paymentId: number
  shipmentId: number
  xmlId: string
}

/** Параметры sale.paymentItemShipment.add. */
export interface iBXRestParamSalePaymentItemShipmentAdd {
  fields: {
    shipmentId?: number
    paymentId?: number
    xmlId?: string
    [field: string]: unknown
  }
}

/** Результат sale.paymentItemShipment.add. */
export interface iBXRestSalePaymentItemShipmentAddResult {
  paymentItemShipment: iBXRestSalePaymentitemshipmentPaymentItemShipment
}

/** Результат sale.paymentItemShipment.getFields. */
export interface iBXRestSalePaymentItemShipmentGetFieldsResult {
  paymentItemShipment: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.paymentItemShipment.list. */
export interface iBXRestParamSalePaymentItemShipmentList {
  select?: string[]
  filter?: {
    paymentId?: number
    shipmentId?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.paymentItemShipment.list. */
export interface iBXRestSalePaymentItemShipmentListResult {
  paymentItemsShipment: {
    dateInsert?: string | null
    id?: number
    paymentId?: number
    shipmentId?: number
    xmlId?: string
  }[]
}

/** Параметры sale.paymentItemShipment.update. */
export interface iBXRestParamSalePaymentItemShipmentUpdate {
  id: number
  fields: {
    xmlId?: string
    [field: string]: unknown
  }
}
