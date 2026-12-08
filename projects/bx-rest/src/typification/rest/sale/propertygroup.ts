import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSalePropertygroupPropertyGroup {
  id: number
  name: string
  personTypeId: number
  sort: number
}

/** Параметры sale.propertyGroup.add. */
export interface iBXRestParamSalePropertyGroupAdd {
  fields: {
    personTypeId?: number
    name?: string
    sort?: number
    [field: string]: unknown
  }
}

/** Результат sale.propertyGroup.add. */
export interface iBXRestSalePropertyGroupAddResult {
  propertyGroup: iBXRestSalePropertygroupPropertyGroup
}

/** Результат sale.propertyGroup.getFields. */
export interface iBXRestSalePropertyGroupGetFieldsResult {
  propertyGroup: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.propertyGroup.list. */
export interface iBXRestParamSalePropertyGroupList {
  select?: string[]
  filter?: {
    '>=id'?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.propertyGroup.list. */
export interface iBXRestSalePropertyGroupListResult {
  propertyGroups: {
    id?: number
    name?: string
    personTypeId?: number
    sort?: number
  }[]
}

/** Параметры sale.propertyGroup.update. */
export interface iBXRestParamSalePropertyGroupUpdate {
  id: number
  fields: {
    personTypeId?: number
    name?: string
    sort?: number
    [field: string]: unknown
  }
}
