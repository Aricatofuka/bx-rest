import type { iBXRestYesNo } from '../base/yes-no'
import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestCatalogProductpropertyUserTypeSettings {
  group: string
  multiple: string
  size: number
  tableName: string
  width: number
}

/** Параметры catalog.productProperty.add. */
export interface iBXRestParamCatalogProductPropertyAdd {
  fields: {
    iblockId: number
    name: string
    propertyType: string
    active?: string
    sort?: number
    code?: string
    defaultValue?: string
    userType?: string
    rowCount?: number
    colCount?: number
    listType?: string
    multiple?: string
    xmlId?: string
    fileType?: string
    multipleCnt?: number
    linkIblockId?: number
    withDescription?: string
    searchable?: string
    filtrable?: string
    isRequired?: string
    hint?: string
    userTypeSettings?: {
      tableName?: string
      [field: string]: unknown
    }
  }
}

/** Результат catalog.productProperty.add. */
export interface iBXRestCatalogProductPropertyAddResult {
  productProperty: {
    active: string
    code: string | null
    colCount: number
    defaultValue: string | null
    fileType: string | null
    filtrable: string
    hint: string | null
    iblockId: number
    id: number
    isRequired: string
    linkIblockId: number | null
    listType: string
    multiple: string
    multipleCnt: number | null
    name: string
    propertyType: string
    rowCount: number
    searchable: string
    sort: number
    timestampX: string
    userType: string | null
    userTypeSettings: Record<string, unknown> | null | iBXRestCatalogProductpropertyUserTypeSettings
    withDescription: string | null
    xmlId: string | null
  }
}

/** Результат catalog.productProperty.get. */
export interface iBXRestCatalogProductPropertyGetResult {
  productProperty: {
    active: iBXRestYesNo
    code: string | null
    colCount: number
    defaultValue: string | null
    fileType: string | null
    filtrable: string
    hint: string | null
    iblockId: number
    id: number
    isRequired: string
    linkIblockId: number | null
    listType: string
    multiple: string
    multipleCnt: number | null
    name: string
    propertyType: string
    rowCount: number
    searchable: string
    sort: number | null
    timestampX: string | null
    userType: string | null
    userTypeSettings: Record<string, unknown> | null | iBXRestCatalogProductpropertyUserTypeSettings
    withDescription: string | null
    xmlId: string | null
  }
}

/** Результат catalog.productProperty.getFields. */
export interface iBXRestCatalogProductPropertyGetFieldsResult {
  productProperty: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.productProperty.list. */
export interface iBXRestParamCatalogProductPropertyList {
  select?: string[]
  filter?: {
    iblockId?: number
    propertyType?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.productProperty.list. */
export interface iBXRestCatalogProductPropertyListResult {
  productProperties: {
    active?: iBXRestYesNo
    code?: string | null
    colCount?: number
    defaultValue?: string | null
    fileType?: string | null
    filtrable?: string
    hint?: string | null
    iblockId?: number
    id?: number
    isRequired?: string
    linkIblockId?: number | null
    listType?: string
    multiple?: string
    multipleCnt?: number | null
    name?: string
    propertyType?: string
    rowCount?: number
    searchable?: string
    sort?: number | null
    timestampX?: string | null
    userType?: string | null
    userTypeSettings?: Record<string, unknown> | null | iBXRestCatalogProductpropertyUserTypeSettings
    withDescription?: string | null
    xmlId?: string | null
  }[]
}

/** Параметры catalog.productProperty.update. */
export interface iBXRestParamCatalogProductPropertyUpdate {
  id: number
  fields: {
    iblockId: number
    name?: string
    propertyType?: string
    active?: string
    sort?: number
    code?: string
    defaultValue?: string
    userType?: string
    rowCount?: number
    colCount?: number
    listType?: string
    multiple?: string
    xmlId?: string
    fileType?: string
    multipleCnt?: number
    linkIblockId?: number
    withDescription?: string
    searchable?: string
    filtrable?: string
    isRequired?: string
    hint?: string
    userTypeSettings?: Record<string, unknown>
  }
}

/** Результат catalog.productProperty.update. */
export interface iBXRestCatalogProductPropertyUpdateResult {
  productProperty: {
    active: iBXRestYesNo
    code: string | null
    colCount: number
    defaultValue: string | null
    fileType: string | null
    filtrable: iBXRestYesNo
    hint: string | null
    iblockId: number
    id: number
    isRequired: iBXRestYesNo
    linkIblockId: number | null
    listType: string | null
    multiple: iBXRestYesNo
    multipleCnt: number | null
    name: string
    propertyType: string
    rowCount: number
    searchable: iBXRestYesNo
    sort: number
    timestampX: string
    userType: string | null
    userTypeSettings: Record<string, unknown> | null
    withDescription: 'Y' | 'N' | null
    xmlId: string | null
  }
}
