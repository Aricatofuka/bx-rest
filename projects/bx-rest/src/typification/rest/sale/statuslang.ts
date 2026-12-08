import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

/** Параметры sale.statusLang.add. */
export interface iBXRestParamSaleStatusLangAdd {
  fields: {
    statusId?: string
    lid?: string
    name?: string
    description?: string
    [field: string]: unknown
  }
}

/** Результат sale.statusLang.add. */
export interface iBXRestSaleStatusLangAddResult {
  statusLang: {
    description: string
    lid: string
    name: string
    statusId: string
  }
}

/** Параметры sale.statusLang.deleteByFilter. */
export interface iBXRestParamSaleStatusLangDeleteByFilter {
  fields: {
    statusId?: string
    lid?: string
    name?: string
    [field: string]: unknown
  }
}

/** Результат sale.statusLang.getFields. */
export interface iBXRestSaleStatusLangGetFieldsResult {
  statusLang: Record<string, iBXRestFieldMetadata>
}

/** Результат sale.statusLang.getListLangs. */
export interface iBXRestSaleStatusLangGetListLangsResult {
  langs: {
    active: string
    lid: string
    name: string
  }[]
}

/** Параметры sale.statusLang.list. */
export interface iBXRestParamSaleStatusLangList {
  select?: string[]
  filter?: {
    statusId?: string
    lid?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.statusLang.list. */
export interface iBXRestSaleStatusLangListResult {
  statusLangs: {
    description?: string
    lid?: string
    name?: string
    statusId?: string
  }[]
}
