import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSalePaymentitembasketPaymentItemBasket {
  basketId: number
  dateInsert: string | null
  id: number
  paymentId: number
  quantity: number
  xmlId: string
}

/** Параметры sale.paymentItemBasket.add. */
export interface iBXRestParamSalePaymentItemBasketAdd {
  fields: {
    quantity?: number
    basketId?: number
    paymentId?: number
    xmlId?: string
    [field: string]: unknown
  }
}

/** Результат sale.paymentItemBasket.add. */
export interface iBXRestSalePaymentItemBasketAddResult {
  paymentItemBasket: iBXRestSalePaymentitembasketPaymentItemBasket
}

/** Результат sale.paymentItemBasket.getFields. */
export interface iBXRestSalePaymentItemBasketGetFieldsResult {
  paymentItemBasket: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.paymentItemBasket.list. */
export interface iBXRestParamSalePaymentItemBasketList {
  select?: string[]
  filter?: {
    paymentId?: number
    '>quantity'?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.paymentItemBasket.list. */
export interface iBXRestSalePaymentItemBasketListResult {
  paymentItemsBasket: {
    basketId?: number
    dateInsert?: string | null
    id?: number
    paymentId?: number
    quantity?: number
    xmlId?: string
  }[]
}

/** Параметры sale.paymentItemBasket.update. */
export interface iBXRestParamSalePaymentItemBasketUpdate {
  id: number
  fields: {
    quantity?: number
    xmlId?: string
    [field: string]: unknown
  }
}
