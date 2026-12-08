import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSaleOrderRequisiteLink {
  bankDetailId: number
  mcBankDetailId: number
  mcRequisiteId: number
  requisiteId: number
}

export interface iBXRestSaleOrderClients {
  entityId: number
  entityTypeId: number
  id: number
  isPrimary: string
  orderId: number
  roleId: number
  sort: number
}

export interface iBXRestSaleOrderTradeBindings {
  externalOrderId: string
  id: number
  orderId: number
  params: null
  tradingPlatformId: string
  tradingPlatformXmlId: string
  xmlId: string
}

/** Параметры sale.order.add. */
export interface iBXRestParamSaleOrderAdd {
  fields: {
    lid: string
    personTypeId: number
    currency: string
    price?: number
    discountValue?: number
    statusId?: string
    empStatusId?: number
    dateInsert?: string
    marked?: string
    empMarkedId?: number
    reasonMarked?: string
    userDescription?: string
    additionalInfo?: string
    comments?: string
    companyId?: number
    responsibleId?: number
    recurringId?: string
    lockedBy?: string
    recountFlag?: string
    affiliateId?: number
    updated1c?: string
    orderTopic?: string
    xmlId?: string
    id1c?: string
    version1c?: string
    externalOrder?: string
    canceled?: string
    empCanceledId?: number
    reasonCanceled?: string
    userId?: number
  }
}

/** Результат sale.order.add. */
export interface iBXRestSaleOrderAddResult {
  order: {
    accountNumber: string
    canceled: string
    clients: Record<string, unknown>[]
    comments: string
    currency: string
    dateInsert: string | null
    dateStatus: string | null
    dateUpdate: string | null
    deducted: string
    empStatusId: number
    id: number
    lid: string
    payed: string
    personTypeId: number
    personTypeXmlId: string
    propertyValues: Record<string, unknown>[]
    requisiteLink: Record<string, number>
    responsibleId: number
    statusId: string
    statusXmlId: string
    updated1c: string
    userDescription: string
    userId: number
    xmlId: string
  }
}

/** Результат sale.order.get. */
export interface iBXRestSaleOrderGetResult {
  order: {
    accountNumber: string
    basketItems: Record<string, unknown>[]
    canceled: string
    currency: string
    dateInsert: string | null
    dateUpdate: string | null
    id: number
    payed: string
    payments: Record<string, unknown>[]
    personTypeId: number
    price: number
    propertyValues: Record<string, unknown>[]
    shipments: Record<string, unknown>[]
    statusId: string
    userId: number
    additionalInfo?: string
    affiliateId?: null
    clients?: iBXRestSaleOrderClients[]
    comments?: string
    companyId?: number
    dateCanceled?: null
    dateLock?: null
    dateMarked?: null
    dateStatus?: string
    deducted?: string
    discountValue?: number
    empCanceledId?: null
    empMarkedId?: null
    empStatusId?: number
    externalOrder?: string
    id1c?: string
    lid?: string
    lockedBy?: string
    marked?: string
    orderTopic?: string
    personTypeXmlId?: string
    reasonCanceled?: string
    reasonMarked?: string
    recountFlag?: string
    recurringId?: string
    requisiteLink?: iBXRestSaleOrderRequisiteLink
    responsibleId?: number
    statusXmlId?: string
    taxValue?: number
    tradeBindings?: iBXRestSaleOrderTradeBindings[]
    updated1c?: string
    userDescription?: string
    version?: number
    version1c?: string
    xmlId?: string
  }
}

/** Результат sale.order.getFields. */
export interface iBXRestSaleOrderGetFieldsResult {
  order: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.order.list. */
export interface iBXRestParamSaleOrderList {
  select?: string[]
  filter?: {
    '<id'?: number
    '@personTypeId'?: number[]
    payed?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.order.list. */
export interface iBXRestSaleOrderListResult {
  orders: {
    accountNumber?: string
    basketItems?: Record<string, unknown>[]
    canceled?: string
    currency?: string
    dateInsert?: string | null
    dateUpdate?: string | null
    id?: number
    payed?: string
    payments?: Record<string, unknown>[]
    personTypeId?: number
    price?: number
    propertyValues?: Record<string, unknown>[]
    shipments?: Record<string, unknown>[]
    statusId?: string
    userId?: number
    additionalInfo?: string
    affiliateId?: null
    clients?: iBXRestSaleOrderClients[]
    comments?: string
    companyId?: number
    dateCanceled?: null
    dateLock?: null
    dateMarked?: null
    dateStatus?: string
    deducted?: string
    discountValue?: number
    empCanceledId?: null
    empMarkedId?: null
    empStatusId?: number
    externalOrder?: string
    id1c?: string
    lid?: string
    lockedBy?: string
    marked?: string
    orderTopic?: string
    personTypeXmlId?: string
    reasonCanceled?: string
    reasonMarked?: string
    recountFlag?: string
    recurringId?: string
    requisiteLink?: iBXRestSaleOrderRequisiteLink
    responsibleId?: number
    statusXmlId?: string
    taxValue?: number
    tradeBindings?: iBXRestSaleOrderTradeBindings[]
    updated1c?: string
    userDescription?: string
    version?: number
    version1c?: string
    xmlId?: string
  }[]
}

/** Параметры sale.order.update. */
export interface iBXRestParamSaleOrderUpdate {
  id: number
  fields: {
    price?: number
    discountValue?: number
    statusId?: string
    empStatusId?: number
    dateInsert?: string
    marked?: string
    empMarkedId?: number
    reasonMarked?: string
    userDescription?: string
    additionalInfo?: string
    comments?: string
    companyId?: number
    responsibleId?: number
    recurringId?: string
    lockedBy?: string
    recountFlag?: string
    affiliateId?: number
    updated1c?: string
    orderTopic?: string
    xmlId?: string
    id1c?: string
    version1c?: string
    externalOrder?: string
    canceled?: string
    empCanceledId?: number
    reasonCanceled?: string
  }
}

/** Результат sale.order.update. */
export interface iBXRestSaleOrderUpdateResult {
  order: {
    accountNumber: string
    additionalInfo: string
    affiliateId: number | null
    canceled: string
    clients: Record<string, unknown>[]
    comments: string
    companyId: number | null
    currency: string
    dateCanceled: string | null
    dateInsert: string | null
    dateLock: string | null
    dateMarked: string | null
    dateStatus: string | null
    dateUpdate: string | null
    deducted: string
    discountValue: number
    empCanceledId: number | null
    empMarkedId: number | null
    empStatusId: number
    externalOrder: string
    id: number
    id1c: string
    lid: string
    lockedBy: string
    marked: string
    orderTopic: string
    payed: string
    personTypeId: number
    personTypeXmlId: string
    price: number
    propertyValues: Record<string, unknown>[]
    reasonCanceled: string
    reasonMarked: string
    recountFlag: string
    recurringId: string
    requisiteLink: Record<string, number>
    responsibleId: number
    statusId: string
    statusXmlId: string
    taxValue: number
    updated1c: string
    userDescription: string
    userId: number
    version: number
    version1c: string
    xmlId: string
  }
}
