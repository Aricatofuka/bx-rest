import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'
import type { iBXRestYesNo } from '../base/yes-no'

/** Результат catalog.ratio.get. */
export interface iBXRestCatalogRatioGetResult {
  ratio: {
    id: number
    isDefault: string
    productId: number
    ratio: number
  }
}

/** Результат catalog.ratio.getFields. */
export interface iBXRestCatalogRatioGetFieldsResult {
  ratio: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.ratio.list. */
export interface iBXRestParamCatalogRatioList {
  select?: string[]
  filter?: {
    '@productId'?: number[]
    '>ratio'?: number
    isDefault?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.ratio.list. */
export interface iBXRestCatalogRatioListResult {
  ratios: {
    id?: number
    isDefault?: iBXRestYesNo
    productId?: number
    ratio?: number
  }[]
}
