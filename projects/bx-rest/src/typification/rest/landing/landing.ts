import type { iBXRestParamSort } from '../base/sort'

/** Параметры landing.landing.add. */
export interface iBXRestParamLandingLandingAdd {
  scope?: string
  fields: {
    TITLE: string
    SITE_ID: number
    CODE?: string
    DESCRIPTION?: string
    XML_ID?: string
    SITEMAP?: string
    FOLDER?: string
    FOLDER_ID?: number
    TPL_ID?: number
    ADDITIONAL_FIELDS?: Record<string, unknown>
    BLOCK_ID?: number
    MENU_CODE?: string
  }
}

/** Параметры landing.landing.addBlock. */
export interface iBXRestParamLandingLandingAddBlock {
  scope?: string
  lid: number
  fields: {
    CODE: string
    AFTER_ID?: number
    ACTIVE?: string
    CONTENT?: string
    RETURN_CONTENT?: string
  }
  preventHistory?: boolean
}

/** Результат landing.landing.addBlock. */
export type iBXRestLandingLandingAddBlockResult = number | {
  id: number
  sections: string
  active: boolean
  access: string
  anchor: string
  content: string
}

/** Параметры landing.landing.addByTemplate. */
export interface iBXRestParamLandingLandingAddByTemplate {
  scope?: string
  siteId: number
  code: string
  fields?: {
    TITLE?: string
    DESCRIPTION?: string
    ID?: number
    FOLDER_ID?: number
    SITE_TYPE?: string
    ADD_IN_MENU?: string
    BLOCK_ID?: number
    MENU_CODE?: string
  }
}

/** Результат landing.landing.addByTemplate. */
export type iBXRestLandingLandingAddByTemplateResult = number | null

/** Параметры landing.landing.copy. */
export interface iBXRestParamLandingLandingCopy {
  scope?: string
  lid: number
  toSiteId?: number
  toFolderId?: number
  skipSystem?: boolean
}

/** Параметры landing.landing.copyBlock. */
export interface iBXRestParamLandingLandingCopyBlock {
  scope?: string
  lid: number
  block: number
  params?: {
    AFTER_ID?: number
    RETURN_CONTENT?: string
  }
}

/** Результат landing.landing.copyBlock. */
export type iBXRestLandingLandingCopyBlockResult = {
  content: {
    access: string
    active: boolean
    anchor: string
    assetStrings: string[]
    content: string
    content_ext: string
    css: string[]
    designed: boolean
    dynamicParams: unknown[]
    id: number
    js: string[]
    lang: string[] | Record<string, string>
    manifest: Record<string, unknown>
    php: boolean
    repoId: number | null
    sections: string
  }
  result: boolean
} | number

/** Параметры landing.landing.delete. */
export interface iBXRestParamLandingLandingDelete {
  scope?: string
  lid: number
}

/** Параметры landing.landing.deleteBlock. */
export interface iBXRestParamLandingLandingDeleteBlock {
  scope?: string
  lid: number
  block: number
}

/** Параметры landing.landing.downBlock. */
export interface iBXRestParamLandingLandingDownBlock {
  scope?: string
  lid: number
  block: number
  preventHistory?: boolean
}

/** Параметры landing.landing.favoriteBlock. */
export interface iBXRestParamLandingLandingFavoriteBlock {
  scope?: string
  lid: number
  block: number
  meta?: {
    name?: string
    section?: string[]
    preview?: number
    tpl_code?: string
  }
}

/** Результат landing.landing.getAdditionalFields. */
export type iBXRestLandingLandingGetAdditionalFieldsResult = Record<string, unknown> | [] | {
  FONTS_CODE: string
  GACOUNTER_USE: string
  METAMAIN_USE: string
  METAMAIN_TITLE: string
  METAOG_TITLE: string
  METAOG_IMAGE: string
  SETTINGS_PRICE_CODE: string[]
  SETTINGS_SHOW_PRICE_COUNT: number
  THEMEFONTS_LINE_HEIGHT: string
  VIEW_TYPE: string
  YACOUNTER_USE: string
}

/** Параметры landing.landing.getList. */
export interface iBXRestParamLandingLandingGetList {
  scope?: string
  params?: {
    select?: string[]
    filter?: {
      SITE_ID?: number
      '=DELETED'?: string
      [field: string]: unknown
    }
    order?: Record<string, iBXRestParamSort>
    group?: unknown[]
    limit?: number
    offset?: number
    get_preview?: boolean
    get_urls?: boolean
    check_area?: boolean
  }
}

/** Результат landing.landing.getList. */
export type iBXRestLandingLandingGetListResult = {
  DATE_MODIFY: string
  DOMAIN_ID: string | null
  ID: string
  IS_AREA?: boolean
  PREVIEW?: string | null
  PUBLIC_URL?: string | null
  SITE_ID: string
  TITLE: string
}[]

/** Параметры landing.landing.markDelete. */
export interface iBXRestParamLandingLandingMarkDelete {
  scope?: string
  lid: number
  mark?: boolean
}

/** Параметры landing.landing.markDeletedBlock. */
export interface iBXRestParamLandingLandingMarkDeletedBlock {
  scope?: string
  lid: number
  block: number
  mark?: boolean
  preventHistory?: boolean
}

/** Параметры landing.landing.move. */
export interface iBXRestParamLandingLandingMove {
  scope?: string
  lid: number
  toSiteId?: number
  toFolderId?: number
}

/** Результат landing.landing.moveBlock. */
export type iBXRestLandingLandingMoveBlockResult = {
  content: {
    access: string
    active: boolean
    anchor: string
    assetStrings: string[]
    content: string
    content_ext: string
    css: string[]
    designed: boolean
    dynamicParams: unknown[]
    id: number
    js: string[]
    lang: Record<string, string> | string[]
    manifest: Record<string, unknown>
    php: boolean
    repoId: number | null
    requiredUserAction?: unknown[]
    sections: string
  }
  result: boolean
} | number

/** Параметры landing.landing.removeEntities. */
export interface iBXRestParamLandingLandingRemoveEntities {
  scope?: string
  lid: number
  data: {
    blocks?: number[]
    images?: {
      block: number
      image: number
    }[]
  }
}

/** Параметры landing.landing.resolveIdByPublicUrl. */
export interface iBXRestParamLandingLandingResolveIdByPublicUrl {
  scope?: string
  landingUrl: string
  siteId: number
}

/** Параметры landing.landing.unfavoriteBlock. */
export interface iBXRestParamLandingLandingUnfavoriteBlock {
  blockId: number
}

/** Параметры landing.landing.update. */
export interface iBXRestParamLandingLandingUpdate {
  scope?: string
  lid: number
  fields: {
    TITLE?: string
    CODE?: string
    DESCRIPTION?: string
    XML_ID?: string
    SITE_ID?: number
    SITEMAP?: string
    FOLDER?: string
    FOLDER_ID?: number
    TPL_ID?: number
    DELETED?: string
    DATE_PUBLIC?: string
    ADDITIONAL_FIELDS?: Record<string, unknown>
  }
}
