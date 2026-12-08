import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestCatalogMeasure {
  code: number
  id: number
  isDefault: string
  measureTitle: string | null
  symbol: string
  symbolIntl: string
  symbolLetterIntl: string
}

/** Параметры catalog.measure.add. */
export interface iBXRestParamCatalogMeasureAdd {
  fields: {
    code: number
    isDefault?: string
    measureTitle: string
    symbol?: string
    symbolIntl?: string
    symbolLetterIntl?: string
  }
}

/** Результат catalog.measure.add. */
export interface iBXRestCatalogMeasureAddResult {
  measure: iBXRestCatalogMeasure
}

/** Результат catalog.measure.getFields. */
export interface iBXRestCatalogMeasureGetFieldsResult {
  measure: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.measure.list. */
export interface iBXRestParamCatalogMeasureList {
  select?: string[]
  filter?: {
    '<=code'?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.measure.list. */
export interface iBXRestCatalogMeasureListResult {
  measures: {
    code?: number
    id?: number
    isDefault?: string
    measureTitle?: string | null
    symbol?: string
    symbolIntl?: string
    symbolLetterIntl?: string
  }[]
}

/** Параметры catalog.measure.update. */
export interface iBXRestParamCatalogMeasureUpdate {
  id: number
  fields: {
    code?: number
    isDefault?: string
    measureTitle?: string
    symbol?: string
    symbolIntl?: string
    symbolLetterIntl?: string
  }
}
