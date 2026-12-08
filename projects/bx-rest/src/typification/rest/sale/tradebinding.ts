import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

/** Результат sale.tradeBinding.getFields. */
export interface iBXRestSaleTradeBindingGetFieldsResult {
  tradeBinding: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.tradeBinding.list. */
export interface iBXRestParamSaleTradeBindingList {
  select?: string[]
  filter?: {
    '!=tradingPlatformId'?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.tradeBinding.list. */
export interface iBXRestSaleTradeBindingListResult {
  tradeBindings: {
    orderId?: number
    tradingPlatformId?: string
  }[]
}
