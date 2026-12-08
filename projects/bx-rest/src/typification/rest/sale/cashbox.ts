import type { iBXRestParamSort } from '../base/sort'

/** Параметры sale.cashbox.add. */
export interface iBXRestParamSaleCashboxAdd {
  NAME: string
  REST_CODE: string
  EMAIL: string
  OFD?: string
  OFD_SETTINGS?: {
    OFD_MODE?: {
      IS_TEST?: string
      [field: string]: unknown
    }
    SELLER_INFO?: Record<string, unknown>
    AUTH?: Record<string, unknown>
  }
  NUMBER_KKM?: string
  ACTIVE?: string
  SORT?: number
  USE_OFFLINE?: string
  SETTINGS?: Record<string, Record<string, unknown>> | []
}

/** Параметры sale.cashbox.delete. */
export interface iBXRestParamSaleCashboxDelete {
  ID: number
}

/** Параметры sale.cashbox.list. */
export interface iBXRestParamSaleCashboxList {
  SELECT?: string[]
  FILTER?: {
    '=NAME'?: string
    '>ID'?: number
    [field: string]: unknown
  }
  ORDER?: Record<string, iBXRestParamSort>
}

/** Результат sale.cashbox.list. */
export type iBXRestSaleCashboxListResult = {
  ACTIVE?: string
  DATE_CREATE?: string | null | Record<string, unknown>
  DATE_LAST_CHECK?: string | null
  EMAIL?: string
  ENABLED?: string
  ID?: string
  KKM_ID?: string | null
  NAME?: string
  NUMBER_KKM?: string
  OFD?: string
  SORT?: string
  USE_OFFLINE?: string
}[]

/** Параметры sale.cashbox.update. */
export interface iBXRestParamSaleCashboxUpdate {
  ID: number
  FIELDS: {
    NAME?: string
    EMAIL?: string
    OFD?: string
    OFD_SETTINGS?: {
      OFD_MODE?: Record<string, unknown>
      SELLER_INFO?: Record<string, unknown>
      AUTH?: Record<string, unknown>
    }
    NUMBER_KKM?: string
    ACTIVE?: string | 'Y' | 'N'
    SORT?: number
    USE_OFFLINE?: string
    SETTINGS?: Record<string, unknown>
  }
}
