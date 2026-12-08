import type { iBXRestParamSort } from '../base/sort'

import type { iBXRestYesNo } from '../base/yes-no'

export interface iBXRestLandingRepowidgetRu {
  W_TITLE?: string
  W_EMPTY?: string
}

export interface iBXRestLandingRepowidgetSelect {
  ID?: number
  XML_ID?: string
  APP_CODE?: string
  ACTIVE?: string
  NAME?: string
  DESCRIPTION?: string
  SECTIONS?: string
  PREVIEW?: string
  CONTENT?: string
  MANIFEST?: Record<string, unknown>
  CREATED_BY_ID?: number
  MODIFIED_BY_ID?: number
  DATE_CREATE?: string
  DATE_MODIFY?: string
  SITE_TEMPLATE_ID?: string
}

/** Параметры landing.repowidget.debug. */
export interface iBXRestParamLandingRepowidgetDebug {
  enable: boolean
}

/** Параметры landing.repowidget.getlist. */
export interface iBXRestParamLandingRepowidgetGetlist {
  params?: {
    select?: (keyof iBXRestLandingRepowidgetSelect)[]
    filter?: {
      ID?: number
      XML_ID?: string
      APP_CODE?: string
      ACTIVE?: string
      NAME?: string
      DESCRIPTION?: string
      SECTIONS?: string
      PREVIEW?: string
      CONTENT?: string
      MANIFEST?: Record<string, unknown>
      CREATED_BY_ID?: number
      MODIFIED_BY_ID?: number
      DATE_CREATE?: string
      DATE_MODIFY?: string
      SITE_TEMPLATE_ID?: string
      '>ID'?: string
    }
    group?: (keyof iBXRestLandingRepowidgetSelect)[]
    order?: Partial<Record<keyof iBXRestLandingRepowidgetSelect, iBXRestParamSort>>
    limit?: number
    offset?: number
  }
}

/** Результат landing.repowidget.getlist. */
export type iBXRestLandingRepowidgetGetlistResult = {
  ACTIVE: iBXRestYesNo
  APP_CODE: string
  CONTENT: string
  CREATED_BY_ID: string
  DATE_CREATE: string
  DATE_MODIFY: string
  DESCRIPTION: string | null
  ID: string
  MANIFEST: Record<string, {
    type: string[]
    subtype: string[]
    subtype_params: {
      rootNode: string
      demoData: {
        desc: string
        count: string
      }
      handler: string
      style: string
      lang: {
        de: {
          W_TITLE: string
          W_EMPTY: string
        }
        en: {
          W_TITLE: string
          W_EMPTY: string
        }
      }
    }
  }>
  MODIFIED_BY_ID: string
  NAME: string
  PREVIEW: string
  SECTIONS: string
  SITE_TEMPLATE_ID: string | null
  XML_ID: string
}[]

/** Параметры landing.repowidget.register. */
export interface iBXRestParamLandingRepowidgetRegister {
  code: string
  fields: {
    NAME: string
    PREVIEW: string
    DESCRIPTION?: string
    CONTENT: string
    SECTIONS: string
    WIDGET_PARAMS: {
      rootNode: string
      lang?: {
        ru?: iBXRestLandingRepowidgetRu
        en?: iBXRestLandingRepowidgetRu
        [field: string]: unknown
      }
      handler: string
      style?: string
      demoData: {
        desc?: string
        count?: number
        persons?: {
          name?: string
          age?: number
        }[]
        [field: string]: unknown
      }
    }
    ACTIVE?: string
    SITE_TEMPLATE_ID?: string
  }
}

/** Параметры landing.repowidget.unregister. */
export interface iBXRestParamLandingRepowidgetUnregister {
  code: string
}
