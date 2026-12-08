import type { iBXRestParamSort } from '../../base/sort'
import type { iBXRestYesNo } from '../../base/yes-no'

export interface iBXRestSaleDeliveryHandlerOPTIONS {
  Option1Code?: string
  Option2Code?: string
  Option3Code?: string
  Option4Code?: string
  Option5Code?: string
}

export interface iBXRestSaleDeliveryHandlerCONFIG {
  TYPE?: string
  CODE?: string
  NAME?: string
  OPTIONS?: iBXRestSaleDeliveryHandlerOPTIONS
}

/** Параметры sale.delivery.handler.add. */
export interface iBXRestParamSaleDeliveryHandlerAdd {
  NAME: string
  CODE: string
  SORT?: number
  DESCRIPTION?: string
  SETTINGS: {
    CALCULATE_URL?: string
    CREATE_DELIVERY_REQUEST_URL?: string
    CANCEL_DELIVERY_REQUEST_URL?: string
    HAS_CALLBACK_TRACKING_SUPPORT?: string
    CONFIG?: iBXRestSaleDeliveryHandlerCONFIG[]
    [field: string]: unknown
  }
  PROFILES: Record<string, unknown>[]
}

/** Параметры sale.delivery.handler.delete. */
export interface iBXRestParamSaleDeliveryHandlerDelete {
  ID: number
}

/** Параметры sale.delivery.handler.list. */
export interface iBXRestParamSaleDeliveryHandlerList {
  FILTER?: {
    '@ID'?: number[]
  }
  ORDER?: Record<string, iBXRestParamSort>
  SELECT?: string[]
}

/** Результат sale.delivery.handler.list. */
export type iBXRestSaleDeliveryHandlerListResult = {
  CODE: string
  DESCRIPTION: string
  ID: number
  NAME: string
  PROFILES: {
    CODE: string
    DESCRIPTION: string
    NAME: string
  }[]
  SETTINGS: {
    CALCULATE_URL: string
    CANCEL_DELIVERY_REQUEST_URL: string
    CONFIG: {
      CODE: string
      NAME: string
      OPTIONS?: Record<string, string>
      TYPE: 'STRING' | 'Y/N' | 'NUMBER' | 'ENUM' | 'DATE' | 'LOCATION'
    }[]
    CREATE_DELIVERY_REQUEST_URL: string
    HAS_CALLBACK_TRACKING_SUPPORT: iBXRestYesNo
  }
  SORT: number
}[]

/** Параметры sale.delivery.handler.update. */
export interface iBXRestParamSaleDeliveryHandlerUpdate {
  ID: number
  NAME?: string
  CODE?: string
  SORT?: number
  DESCRIPTION?: string
  SETTINGS?: {
    CALCULATE_URL: string
    CREATE_DELIVERY_REQUEST_URL?: string
    CANCEL_DELIVERY_REQUEST_URL?: string
    HAS_CALLBACK_TRACKING_SUPPORT?: string
    CONFIG?: iBXRestSaleDeliveryHandlerCONFIG[]
  }
  PROFILES?: {
    NAME: string
    CODE: string
    DESCRIPTION?: string
  }[]
}
