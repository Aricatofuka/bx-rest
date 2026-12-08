import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSaleStatus {
  color: string
  id: string
  notify: string
  sort: number
  type: string
  xmlId: string
}

/** Параметры sale.status.add. */
export interface iBXRestParamSaleStatusAdd {
  fields: {
    id?: string
    type?: string
    notify?: string
    sort?: number
    color?: string
    xmlId?: string
    [field: string]: unknown
  }
}

/** Результат sale.status.add. */
export interface iBXRestSaleStatusAddResult {
  status: iBXRestSaleStatus
}

/** Параметры sale.status.delete. */
export interface iBXRestParamSaleStatusDelete {
  id: string
}

/** Результат sale.status.get. */
export interface iBXRestSaleStatusGetResult {
  status: {
    color: string
    id: string
    notify: string
    sort: number
    type: string
    xmlId: string | null
  }
}

/** Результат sale.status.getFields. */
export interface iBXRestSaleStatusGetFieldsResult {
  status: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.status.list. */
export interface iBXRestParamSaleStatusList {
  select?: string[]
  filter?: {
    id?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.status.list. */
export interface iBXRestSaleStatusListResult {
  statuses: {
    color?: string
    id?: string
    notify?: string
    sort?: number
    type?: string
    xmlId?: string | null
  }[]
}

/** Параметры sale.status.update. */
export interface iBXRestParamSaleStatusUpdate {
  id: string
  fields: {
    type?: string
    notify?: string
    sort?: number
    color?: string
    xmlId?: string
    [field: string]: unknown
  }
}
