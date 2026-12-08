import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestCatalogPricetypelangPriceTypeLang {
  catalogGroupId: number
  id: number
  lang: string
  name: string
}

/** Параметры catalog.priceTypeLang.add. */
export interface iBXRestParamCatalogPriceTypeLangAdd {
  fields: {
    catalogGroupId: number
    name: string
    lang: string
  }
}

/** Результат catalog.priceTypeLang.add. */
export interface iBXRestCatalogPriceTypeLangAddResult {
  priceTypeLang: iBXRestCatalogPricetypelangPriceTypeLang
}

/** Результат catalog.priceTypeLang.getFields. */
export interface iBXRestCatalogPriceTypeLangGetFieldsResult {
  priceTypeLang: Record<string, iBXRestFieldMetadata>
}

/** Результат catalog.priceTypeLang.getLanguages. */
export interface iBXRestCatalogPriceTypeLangGetLanguagesResult {
  languages: {
    active: string
    lid: string
    name: string
  }[]
}

/** Параметры catalog.priceTypeLang.list. */
export interface iBXRestParamCatalogPriceTypeLangList {
  select?: string[]
  filter?: {
    catalogGroupId?: number
    '@lang'?: string[]
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.priceTypeLang.list. */
export interface iBXRestCatalogPriceTypeLangListResult {
  priceTypeLangs: {
    catalogGroupId?: number
    id?: number
    lang?: string
    name?: string
  }[]
}

/** Параметры catalog.priceTypeLang.update. */
export interface iBXRestParamCatalogPriceTypeLangUpdate {
  id: number
  fields: {
    catalogGroupId?: number
    name?: string
    lang?: unknown
  }
}
