import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

/** Результат catalog.extra.get. */
export interface iBXRestCatalogExtraGetResult {
  extra: {
    id: number
    name: string
    percentage: number
  }
}

/** Результат catalog.extra.getFields. */
export interface iBXRestCatalogExtraGetFieldsResult {
  extra: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.extra.list. */
export interface iBXRestParamCatalogExtraList {
  select?: string[]
  filter?: {
    '>percentage'?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.extra.list. */
export interface iBXRestCatalogExtraListResult {
  extras: {
    id?: number
    name?: string
    percentage?: number
  }[]
}
