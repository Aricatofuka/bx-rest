import type { iBXRestParamSort } from '../base/sort'

/** Параметры landing.template.getLandingRef. */
export interface iBXRestParamLandingTemplateGetLandingRef {
  id: number
}

/** Результат landing.template.getLandingRef. */
export type iBXRestLandingTemplateGetLandingRefResult = Record<string, number> | true | boolean

/** Параметры landing.template.getList. */
export interface iBXRestParamLandingTemplateGetList {
  params?: {
    select?: string[]
    filter?: {
      '=ACTIVE'?: string
      [field: string]: unknown
    }
    order?: Record<string, iBXRestParamSort>
    group?: unknown[]
    limit?: number
    offset?: number
  }
}

/** Результат landing.template.getList. */
export type iBXRestLandingTemplateGetListResult = {
  ACTIVE: string
  DATE_MODIFY: string
  ID: string
  SORT: string
  TITLE: string
  XML_ID: string
}[]

/** Параметры landing.template.setLandingRef. */
export interface iBXRestParamLandingTemplateSetLandingRef {
  id: number
  data?: Record<string, unknown>
}
