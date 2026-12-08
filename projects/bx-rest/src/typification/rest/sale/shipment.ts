import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSaleShipmentShipmentItems {
  basketId: number
  dateInsert: string
  id: number
  orderDeliveryId: number
  quantity: number
  reservedQuantity: number
  xmlId: string
}

/** Параметры sale.shipment.add. */
export interface iBXRestParamSaleShipmentAdd {
  fields: {
    orderId?: number
    allowDelivery?: string
    deducted?: string
    deliveryId?: number
    statusId?: string
    deliveryDocDate?: string
    deliveryDocNum?: string
    trackingNumber?: string
    basePriceDelivery?: number
    comments?: string
    responsibleId?: number
    xmlId?: string
    [field: string]: unknown
  }
}

/** Результат sale.shipment.add. */
export interface iBXRestSaleShipmentAddResult {
  shipment: {
    accountNumber: string
    allowDelivery: string
    basePriceDelivery: number
    canceled: string
    comments: string
    currency: string
    customPriceDelivery: string
    dateAllowDelivery: string | null
    dateDeducted: string | null
    dateInsert: string | null
    dateResponsibleId: string | null
    deducted: string
    deliveryDocDate: string | null
    deliveryDocNum: string
    deliveryId: number
    deliveryName: string
    deliveryXmlId: string
    empAllowDeliveryId: number
    empDeductedId: number
    empResponsibleId: number
    id: number
    marked: string
    orderId: number
    priceDelivery: number
    responsibleId: number
    shipmentItems: unknown[]
    statusId: string
    statusXmlId: string
    system: string
    trackingNumber: string
    xmlId: string
  }
}

/** Результат sale.shipment.get. */
export interface iBXRestSaleShipmentGetResult {
  shipment: {
    accountNumber: string
    allowDelivery: string
    basePriceDelivery: number
    canceled: string
    comments: string
    companyId: number
    currency: string
    customPriceDelivery: string
    dateAllowDelivery: string | null
    dateCanceled: string | null
    dateDeducted: string | null
    dateInsert: string
    dateMarked: string | null
    dateResponsibleId: string
    deducted: string
    deliveryDocDate: string | null
    deliveryDocNum: string
    deliveryId: number
    deliveryName: string
    deliveryXmlId: string
    discountPrice: number
    empAllowDeliveryId: number | null
    empCanceledId: number | null
    empDeductedId: number | null
    empMarkedId: number | null
    empResponsibleId: number | null
    externalDelivery: string
    id: number
    id1c: string
    marked: string
    orderId: number
    priceDelivery: number
    reasonMarked: string
    reasonUndoDeducted: string
    responsibleId: number
    shipmentItems: iBXRestSaleShipmentShipmentItems[]
    statusId: string
    statusXmlId: string
    system: string
    trackingDescription: string
    trackingLastCheck: string
    trackingNumber: string
    trackingStatus: string
    updated1c: string
    version1c: string
    xmlId: string
  }
}

/** Результат sale.shipment.getFields. */
export interface iBXRestSaleShipmentGetFieldsResult {
  shipment: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.shipment.list. */
export interface iBXRestParamSaleShipmentList {
  select?: string[]
  filter?: {
    '>=id'?: number
    '@orderId'?: number[]
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.shipment.list. */
export interface iBXRestSaleShipmentListResult {
  shipments: {
    accountNumber?: string
    allowDelivery?: string
    basePriceDelivery?: number
    canceled?: string
    comments?: string
    companyId?: number
    currency?: string
    customPriceDelivery?: string
    dateAllowDelivery?: string | null
    dateCanceled?: string | null
    dateDeducted?: string | null
    dateInsert?: string
    dateMarked?: string | null
    dateResponsibleId?: string
    deducted?: string
    deliveryDocDate?: string | null
    deliveryDocNum?: string
    deliveryId?: number
    deliveryName?: string
    deliveryXmlId?: string
    discountPrice?: number | null
    empAllowDeliveryId?: number | null
    empCanceledId?: number | null
    empDeductedId?: number | null
    empMarkedId?: number | null
    empResponsibleId?: number | null
    externalDelivery?: string
    id?: number
    id1c?: string
    marked?: string
    orderId?: number
    priceDelivery?: number
    reasonMarked?: string
    reasonUndoDeducted?: string
    responsibleId?: number
    shipmentItems?: iBXRestSaleShipmentShipmentItems[]
    statusId?: string
    statusXmlId?: string
    system?: string
    trackingDescription?: string
    trackingLastCheck?: string
    trackingNumber?: string
    trackingStatus?: string
    updated1c?: string
    version1c?: string
    xmlId?: string
  }[]
}

/** Параметры sale.shipment.update. */
export interface iBXRestParamSaleShipmentUpdate {
  id: number
  fields: {
    allowDelivery?: string
    deducted?: string
    deliveryId?: number
    statusId?: string
    deliveryDocDate?: string
    deliveryDocNum?: string
    trackingNumber?: string
    basePriceDelivery?: number
    comments?: string
    responsibleId?: number
    xmlId?: string
    [field: string]: unknown
  }
}

/** Результат sale.shipment.update. */
export interface iBXRestSaleShipmentUpdateResult {
  shipment: {
    accountNumber: string
    allowDelivery: string
    basePriceDelivery: number
    canceled: string
    comments: string
    companyId: number | null
    currency: string
    dateAllowDelivery: string | null
    dateDeducted: string | null
    dateInsert: string | null
    deducted: string
    deliveryDocDate: string | null
    deliveryDocNum: string
    deliveryId: number
    deliveryName: string
    discountPrice: number
    id: number
    marked: string
    orderId: number
    priceDelivery: number
    responsibleId: number | null
    shipmentItems: unknown[]
    statusId: string
    trackingNumber: string
    xmlId: string
    customPriceDelivery?: string
    dateCanceled?: null
    dateMarked?: null
    dateResponsibleId?: string
    deliveryXmlId?: string
    empAllowDeliveryId?: number
    empCanceledId?: null
    empDeductedId?: number
    empMarkedId?: null
    empResponsibleId?: number
    externalDelivery?: string
    id1c?: string
    reasonMarked?: string
    reasonUndoDeducted?: string
    statusXmlId?: string
    system?: string
    trackingDescription?: string
    trackingLastCheck?: string
    trackingStatus?: string
    updated1c?: string
    version1c?: string
  }
}
