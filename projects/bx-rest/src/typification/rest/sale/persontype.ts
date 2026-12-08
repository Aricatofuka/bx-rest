import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSalePersontypePersonType {
  active: string
  code: string
  id: number
  name: string
  sort: string
  xmlId: string
}

/** Параметры sale.personType.add. */
export interface iBXRestParamSalePersonTypeAdd {
  fields: {
    name?: string
    sort?: string
    active?: string
    code?: string
    xmlId?: string
    [field: string]: unknown
  }
}

/** Результат sale.personType.add. */
export interface iBXRestSalePersonTypeAddResult {
  personType: iBXRestSalePersontypePersonType
}

/** Результат sale.personType.get. */
export interface iBXRestSalePersonTypeGetResult {
  personType: {
    active: string
    code: string | null
    id: number
    name: string
    sort: string
    xmlId: string | null
  }
}

/** Результат sale.personType.getFields. */
export interface iBXRestSalePersonTypeGetFieldsResult {
  personType: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.personType.list. */
export interface iBXRestParamSalePersonTypeList {
  select?: string[]
  filter?: {
    '<=sort'?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.personType.list. */
export interface iBXRestSalePersonTypeListResult {
  personTypes: {
    active?: string
    code?: string | null
    id?: number
    name?: string
    sort?: string
    xmlId?: string | null
  }[]
}

/** Параметры sale.personType.update. */
export interface iBXRestParamSalePersonTypeUpdate {
  id: number
  fields: {
    name?: string
    [field: string]: unknown
  }
}
