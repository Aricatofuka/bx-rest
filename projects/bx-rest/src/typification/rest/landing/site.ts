import type { iBXRestParamSort } from '../base/sort'

export type iBXRestLandingSiteScope = 'GROUP' | 'KNOWLEDGE' | 'VIBE' | 'MAINPAGE'

/** Параметры landing.site.add. */
export interface iBXRestParamLandingSiteAdd {
  scope?: iBXRestLandingSiteScope
  fields: {
    TITLE: string
    CODE: string
    TYPE?: 'PAGE' | 'STORE' | 'SMN' | 'GROUP' | 'KNOWLEDGE' | 'VIBE'
    DOMAIN_ID?: number | string
    DESCRIPTION?: string
    XML_ID?: string
    ADDITIONAL_FIELDS?: Record<string, unknown>
  }
}

/** Параметры landing.site.addFolder. */
export interface iBXRestParamLandingSiteAddFolder {
  scope?: string
  siteId: number
  fields: {
    TITLE: string
    CODE?: string
    PARENT_ID?: number
    ACTIVE?: string
  }
}

/** Параметры landing.site.bindingToGroup. */
export interface iBXRestParamLandingSiteBindingToGroup {
  groupId: number
  id: number
}

/** Параметры landing.site.bindingToMenu. */
export interface iBXRestParamLandingSiteBindingToMenu {
  id: number
  menuCode: string
}

/** Параметры landing.site.delete. */
export interface iBXRestParamLandingSiteDelete {
  scope?: string
  id: number
}

/** Параметры landing.site.fullExport. */
export interface iBXRestParamLandingSiteFullExport {
  id: number
  params?: {
    edit_mode?: string
    scope?: string
    hooks_disable?: string[]
    code?: string
    name?: string
    description?: string
    preview?: string
    preview2x?: string
    preview3x?: string
    preview_url?: string
  }
}

/** Результат landing.site.fullExport. */
export interface iBXRestLandingSiteFullExportResult {
  charset: string
  code: string
  description: string
  fields: {
    ADDITIONAL_FIELDS: Record<string, unknown> | unknown[] | {
      COOKIES_USE: string
      B24BUTTON_COLOR: string
      BACKGROUND_PICTURE: string
      THEME_USE: string
    }
    LANDING_ID_404: string | number
    LANDING_ID_INDEX: string | number
    TITLE: string
  }
  folders: Record<string, unknown> | unknown[]
  items: Record<string, {
    old_id: string
    code: string
    name: string
    description: string
    preview: string
    preview2x: string
    preview3x: string
    preview_url: string
    show_in_list: string
    type: string
    version: number
    fields: {
      TITLE: string
      RULE: null
      ADDITIONAL_FIELDS: {
        B24BUTTON_USE: string
        METAOG_TITLE: string
        THEME_USE: string
      }
    }
    layout: unknown[]
    items: {
      '#block28175': {
        old_id: number
        code: string
        access: string
        anchor: string
        nodes: {
          '.landing-block-node-menu-list-item-link': {
            href: string
            target: string
            text: string
          }[]
        }
        style: {
          '.navbar': string[]
        }
        attrs: {
          '.navbar-collapse': {
            id: string
          }[]
        }
      }
    }
  }>
  layout: Record<string, unknown> | unknown[]
  name: string
  preview: string
  preview_url: string
  preview2x: string
  preview3x: string
  show_in_list: string
  site_code: string
  syspages: Record<string, unknown> | unknown[]
  type: string
  version: number
}

/** Результат landing.site.getAdditionalFields. */
export type iBXRestLandingSiteGetAdditionalFieldsResult = Record<string, string | number | string[]> | null | {
  COOKIES_USE: string
  COOKIES_AGREEMENT_ID: string
  COOKIES_COLOR_BG: string
  COOKIES_COLOR_TEXT: string
  COOKIES_POSITION: string
  COOKIES_MODE: string
  B24BUTTON_CODE: string
  B24BUTTON_COLOR: string
  B24BUTTON_COLOR_VALUE: string
  COPYRIGHT_SHOW: string
  COPYRIGHT_CODE: string
  SETTINGS_PRICE_CODE: string[]
  SETTINGS_SHOW_PRICE_COUNT: number
  SETTINGS_CURRENCY_ID: string
  SPEED_USE_LAZY: string
  THEME_CODE: string
  THEME_COLOR: string
  YACOUNTER_USE: string
  YACOUNTER_COUNTER: string
  ROBOTS_USE: string
  ROBOTS_CONTENT: string
  CSSBLOCK_USE: string
  HEADBLOCK_USE: string
}

/** Параметры landing.site.getFolders. */
export interface iBXRestParamLandingSiteGetFolders {
  scope?: string
  siteId: number
  filter?: {
    ID?: number
    PARENT_ID?: number | null
    INDEX_ID?: number
    ACTIVE?: string
    DELETED?: string
    TITLE?: string
    CODE?: string
    CREATED_BY_ID?: number
    MODIFIED_BY_ID?: number
    DATE_CREATE?: string
    DATE_MODIFY?: string
    '=DELETED'?: string
  }
}

/** Результат landing.site.getFolders. */
export type iBXRestLandingSiteGetFoldersResult = {
  ACTIVE: string
  CODE: string
  CREATED_BY_ID: string
  DATE_CREATE: string
  DATE_CREATE_ISO: string
  DATE_MODIFY: string
  DATE_MODIFY_ISO: string
  DELETED: string
  ID: string
  INDEX_ID: string | null
  MODIFIED_BY_ID: string
  PARENT_ID: string | null
  SITE_ID: string
  TITLE: string
}[]

/** Параметры landing.site.getGroupBindings. */
export interface iBXRestParamLandingSiteGetGroupBindings {
  groupId?: number
}

/** Результат landing.site.getGroupBindings. */
export type iBXRestLandingSiteGetGroupBindingsResult = {
  BINDING_ID: string
  ENTITY_ID: string
  ENTITY_TYPE: string
  PUBLIC_URL: string
  TITLE: string
}[]

/** Параметры landing.site.getList. */
export interface iBXRestParamLandingSiteGetList {
  scope?: iBXRestLandingSiteScope
  params?: {
    select?: string[]
    filter?: {
      '=DELETED'?: string
      [field: string]: unknown
    }
    order?: Record<string, iBXRestParamSort>
    group?: unknown[]
    limit?: number
    offset?: number
  }
}

/** Результат landing.site.getList. */
export type iBXRestLandingSiteGetListResult = {
  ID: string
  TITLE: string
  TYPE: string
}[]

/** Параметры landing.site.getMenuBindings. */
export interface iBXRestParamLandingSiteGetMenuBindings {
  menuCode?: string
}

/** Параметры landing.site.getPublicUrl. */
export interface iBXRestParamLandingSiteGetPublicUrl {
  scope?: string
  id: number | number[]
}

/** Результат landing.site.getPublicUrl. */
export type iBXRestLandingSiteGetPublicUrlResult = string | Record<string, string>

/** Параметры landing.site.getRights. */
export interface iBXRestParamLandingSiteGetRights {
  id: number
}

/** Результат landing.site.getRights. */
export type iBXRestLandingSiteGetRightsResult = string[]

/** Параметры landing.site.markDelete. */
export interface iBXRestParamLandingSiteMarkDelete {
  scope?: string
  id: number
  mark?: boolean
}

/** Параметры landing.site.publicationFolder. */
export interface iBXRestParamLandingSitePublicationFolder {
  scope?: string
  folderId: number
  mark?: boolean
}

/** Параметры landing.site.setRights. */
export interface iBXRestParamLandingSiteSetRights {
  id: number
  rights?: {
    AU?: string[]
    U3?: string[]
  }
}

/** Параметры landing.site.unpublicFolder. */
export interface iBXRestParamLandingSiteUnpublicFolder {
  scope?: string
  folderId: number
}

/** Параметры landing.site.update. */
export interface iBXRestParamLandingSiteUpdate {
  scope?: string
  id: number
  fields: {
    TITLE?: string
    CODE?: string
    TYPE?: string
    DOMAIN_ID?: number
    DESCRIPTION?: string
    XML_ID?: string
    LANDING_ID_INDEX?: number
    LANDING_ID_404?: number
    LANDING_ID_503?: number
  }
}

/** Параметры landing.site.updateFolder. */
export interface iBXRestParamLandingSiteUpdateFolder {
  scope?: string
  siteId: number
  folderId: number
  fields: {
    TITLE?: string
    CODE?: string
    PARENT_ID?: number
    INDEX_ID?: number
    ACTIVE?: string
  }
}
