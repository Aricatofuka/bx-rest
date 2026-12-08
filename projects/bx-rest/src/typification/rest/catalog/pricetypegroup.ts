import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

/** Параметры catalog.priceTypeGroup.add. */
export interface iBXRestParamCatalogPriceTypeGroupAdd {
  fields: {
    catalogGroupId: number
    groupId: number
    access: string
  }
}

/** Результат catalog.priceTypeGroup.add. */
export interface iBXRestCatalogPriceTypeGroupAddResult {
  priceTypeGroup: {
    access: string
    catalogGroupId: number
    groupId: number
    id: number
  }
}

/** Результат catalog.priceTypeGroup.getFields. */
export interface iBXRestCatalogPriceTypeGroupGetFieldsResult {
  priceTypeGroup: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.priceTypeGroup.list. */
export interface iBXRestParamCatalogPriceTypeGroupList {
  select?: string[]
  filter?: {
    catalogGroupId?: number
    groupId?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.priceTypeGroup.list. */
export interface iBXRestCatalogPriceTypeGroupListResult {
  priceTypeGroups: {
    access?: string
    catalogGroupId?: number
    groupId?: number
    id?: number
  }[]
}
