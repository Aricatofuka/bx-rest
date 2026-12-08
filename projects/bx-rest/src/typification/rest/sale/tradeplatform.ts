import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

/** Результат sale.tradePlatform.getFields. */
export interface iBXRestSaleTradePlatformGetFieldsResult {
  tradePlatform: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.tradePlatform.list. */
export interface iBXRestParamSaleTradePlatformList {
  select?: string[]
  filter?: {
    '%code'?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.tradePlatform.list. */
export interface iBXRestSaleTradePlatformListResult {
  tradePlatforms: {
    code?: string
    id?: number
  }[]
}
