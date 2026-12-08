import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSaleDeliveryParent {
  ACTIVE: string
  CURRENCY: string
  DESCRIPTION: string
  ID: number
  LOGOTYPE: number | null
  NAME: string
  PARENT_ID: number | null
  SORT: number
}

/** Параметры sale.delivery.add. */
export interface iBXRestParamSaleDeliveryAdd {
  REST_CODE: string
  NAME: string
  CURRENCY: string
  DESCRIPTION?: string
  SORT?: number | string
  ACTIVE?: string
  CONFIG?: {
    CODE: string
    VALUE: string | number
  }[]
  LOGOTYPE?: string
}

/** Результат sale.delivery.add. */
export interface iBXRestSaleDeliveryAddResult {
  parent: iBXRestSaleDeliveryParent
  profiles: iBXRestSaleDeliveryParent[]
}

/** Параметры sale.delivery.delete. */
export interface iBXRestParamSaleDeliveryDelete {
  ID: number
}

/** Параметры sale.delivery.getList. */
export interface iBXRestParamSaleDeliveryGetList {
  SELECT?: string[]
  FILTER?: {
    '@ID'?: number[]
    [field: string]: unknown
  }
  ORDER?: Record<string, iBXRestParamSort>
}

/** Результат sale.delivery.getList. */
export type iBXRestSaleDeliveryGetListResult = {
  ACTIVE: string
  CURRENCY: string
  DESCRIPTION: string
  ID: number
  NAME: string
  PARENT_ID: number | null
  SORT: number
}[]

/** Параметры sale.delivery.update. */
export interface iBXRestParamSaleDeliveryUpdate {
  ID: number
  NAME?: string
  CURRENCY?: string
  DESCRIPTION?: string
  SORT?: number
  ACTIVE?: string
  LOGOTYPE?: string
}
