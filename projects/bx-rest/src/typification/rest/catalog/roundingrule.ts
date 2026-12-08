import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestCatalogRoundingruleRoundingRule {
  catalogGroupId: number
  createdBy: number
  dateCreate: string | null
  dateModify: string | null
  id: number
  modifiedBy: number
  price: number
  roundPrecision: number
  roundType: number
}

/** Параметры catalog.roundingRule.add. */
export interface iBXRestParamCatalogRoundingRuleAdd {
  fields: {
    catalogGroupId: number
    price: number
    roundType: number
    roundPrecision: number
  }
}

/** Результат catalog.roundingRule.add. */
export interface iBXRestCatalogRoundingRuleAddResult {
  roundingRule: iBXRestCatalogRoundingruleRoundingRule
}

/** Результат catalog.roundingRule.getFields. */
export interface iBXRestCatalogRoundingRuleGetFieldsResult {
  roundingRule: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.roundingRule.list. */
export interface iBXRestParamCatalogRoundingRuleList {
  select?: string[]
  filter?: {
    modifiedBy?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.roundingRule.list. */
export interface iBXRestCatalogRoundingRuleListResult {
  roundingRules: {
    catalogGroupId?: number
    createdBy?: number
    dateCreate?: string | null
    dateModify?: string | null
    id?: number
    modifiedBy?: number
    price?: number
    roundPrecision?: number
    roundType?: number
  }[]
}

/** Параметры catalog.roundingRule.update. */
export interface iBXRestParamCatalogRoundingRuleUpdate {
  id: number
  fields: {
    catalogGroupId: number
    price: number
    roundType: number
    roundPrecision: number
  }
}
