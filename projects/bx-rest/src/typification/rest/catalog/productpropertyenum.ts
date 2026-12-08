import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestCatalogProductpropertyenumProductPropertyEnum {
  def: string
  id: number
  propertyId: number
  sort: number
  value: string
  xmlId: string
}

/** Параметры catalog.productPropertyEnum.add. */
export interface iBXRestParamCatalogProductPropertyEnumAdd {
  fields: {
    propertyId: number
    value: string
    xmlId: string
    def?: string
    sort?: number
  }
}

/** Результат catalog.productPropertyEnum.add. */
export interface iBXRestCatalogProductPropertyEnumAddResult {
  productPropertyEnum: iBXRestCatalogProductpropertyenumProductPropertyEnum
}

/** Результат catalog.productPropertyEnum.getFields. */
export interface iBXRestCatalogProductPropertyEnumGetFieldsResult {
  productPropertyEnum: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.productPropertyEnum.list. */
export interface iBXRestParamCatalogProductPropertyEnumList {
  select?: string[]
  filter?: {
    propertyId?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.productPropertyEnum.list. */
export interface iBXRestCatalogProductPropertyEnumListResult {
  productPropertyEnums: {
    def?: string
    id?: number
    propertyId?: number
    sort?: number
    value?: string
    xmlId?: string
  }[]
}

/** Параметры catalog.productPropertyEnum.update. */
export interface iBXRestParamCatalogProductPropertyEnumUpdate {
  id: number
  fields: {
    propertyId: number
    value: string
    xmlId: string
    def?: string
    sort?: number
  }
}
