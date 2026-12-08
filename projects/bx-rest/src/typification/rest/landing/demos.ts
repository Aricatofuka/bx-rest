import type { iBXRestParamSort } from '../base/sort'

/** Параметры landing.demos.getList. */
export interface iBXRestParamLandingDemosGetList {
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

/** Результат landing.demos.getList. */
export type iBXRestLandingDemosGetListResult = {
  DATE_MODIFY: string
  ID: string
  MANIFEST: Record<string, unknown> | boolean
  TITLE: string
  TYPE: string
  XML_ID: string
}[]

/** Параметры landing.demos.getPageList. */
export interface iBXRestParamLandingDemosGetPageList {
  filter?: {
    TYPE?: string
    [field: string]: unknown
  }
  type: iBXRestLandingDemoType
}

/** Результат landing.demos.getPageList. */
export type iBXRestLandingDemosGetPageListResult = Record<string, {
  ID: string
  XML_ID: string
  TYPE: string[] | string
  TITLE: string
  ACTIVE: boolean
  PUBLICATION: boolean
  LOCK_DELETE?: boolean
  AVAILABLE?: boolean
  SINGLETON?: boolean
  SECTION: string[]
  DESCRIPTION?: string
  PREVIEW?: string
  PREVIEW2X?: string
  PREVIEW3X?: string
  APP_CODE?: string
  REST?: number
  DATA: Record<string, unknown>
}>

/** Тип шаблона для методов landing.demos.*. */
export type iBXRestLandingDemoType = 'page' | 'store' | 'knowledge' | 'group' | 'mainpage'

export interface iBXRestLandingDemoTemplate {
  code: string
  name?: string
  description?: string | null
  type?: iBXRestLandingDemoType
  tpl_type?: 'S' | 'P'
  version?: number
  fields?: Record<string, unknown>
  layout?: Record<string, unknown> | unknown[]
  preview?: string
  preview2x?: string
  preview3x?: string
  preview_url?: string
  show_in_list?: 'Y' | 'N'
}

export interface iBXRestLandingDemoBlock {
  code?: string
  old_id?: number
  access?: string
  anchor?: string
  cards?: Record<string, unknown>
  nodes?: Record<string, unknown>
  style?: Record<string, unknown>
  attrs?: Record<string, unknown>
}

export interface iBXRestLandingDemoPage extends iBXRestLandingDemoTemplate {
  old_id?: string | number
  items?: Record<string, iBXRestLandingDemoBlock> | iBXRestLandingDemoBlock[]
}

export interface iBXRestLandingDemoSite extends iBXRestLandingDemoTemplate {
  charset?: string
  site_code?: string
  folders?: Record<string, unknown> | unknown[]
  items?: Record<string, iBXRestLandingDemoPage>
  syspages?: unknown[]
}

/** Параметры landing.demos.register. */
export interface iBXRestParamLandingDemosRegister {
  data: iBXRestLandingDemoSite | (iBXRestLandingDemoPage | iBXRestLandingDemoSite)[]
  params?: {
    site_template_id?: string
    lang?: Record<string, unknown>
    lang_original?: string
  }
}

/** Результат landing.demos.register. */
export type iBXRestLandingDemosRegisterResult = number[]

/** Параметры landing.demos.unregister. */
export interface iBXRestParamLandingDemosUnregister {
  code: string
}
