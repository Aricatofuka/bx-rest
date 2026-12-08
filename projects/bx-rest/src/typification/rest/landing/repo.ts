import type { iBXRestParamSort } from '../base/sort'

/** Параметры landing.repo.checkContent. */
export interface iBXRestParamLandingRepoCheckContent {
  splitter?: string
  content: string
}

/** Результат landing.repo.checkContent. */
export interface iBXRestLandingRepoCheckContentResult {
  content: string
  is_bad: boolean
}

/** Параметры landing.repo.getList. */
export interface iBXRestParamLandingRepoGetList {
  params?: {
    select?: string[]
    filter?: {
      ACTIVE?: string
      [field: string]: unknown
    }
    order?: Record<string, iBXRestParamSort>
    group?: string[]
    limit?: number
    offset?: number
  }
}

/** Результат landing.repo.getList. */
export type iBXRestLandingRepoGetListResult = {
  ACTIVE: string
  APP_CODE: string | null
  CONTENT: string
  CREATED_BY_ID: string
  DATE_CREATE: string
  DATE_MODIFY: string
  DESCRIPTION: string
  ID: string
  MANIFEST: Record<string, unknown> | boolean | {
    block: {
      name: string
    }
    nodes: {
      '.landing-block-node-text': {
        name: string
        type: string
      }
    }
  }
  MODIFIED_BY_ID: string
  NAME: string
  PREVIEW: string
  SECTIONS: string
  SITE_TEMPLATE_ID: string | null
  XML_ID: string
}[]

/** Параметры landing.repo.register. */
export interface iBXRestParamLandingRepoRegister {
  code: string
  fields: {
    NAME: string
    CONTENT: string
    SECTIONS: string
    PREVIEW: string
    DESCRIPTION?: string
    ACTIVE?: 'Y' | 'N'
    SITE_TEMPLATE_ID?: string
    RESET?: 'Y' | 'N'
  }
  manifest?: Record<string, unknown>
}

/** Параметры landing.repo.unbind. */
export interface iBXRestParamLandingRepoUnbind {
  handler?: string
  code: string
}

/** Результат landing.repo.unbind. */
export type iBXRestLandingRepoUnbindResult = boolean | null

/** Параметры landing.repo.unregister. */
export interface iBXRestParamLandingRepoUnregister {
  code: string
}
