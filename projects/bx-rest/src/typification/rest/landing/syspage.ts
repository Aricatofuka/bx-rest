/** Параметры landing.syspage.deleteForLanding. */
export interface iBXRestParamLandingSyspageDeleteForLanding {
  scope?: string
  id: number
}

/** Параметры landing.syspage.deleteForSite. */
export interface iBXRestParamLandingSyspageDeleteForSite {
  id: number
}

/** Результат landing.syspage.get. */
export type iBXRestLandingSyspageGetResult = Record<string, {
  TYPE: string
  LANDING_ID: string
  TITLE: string
  DELETED: string
  ACTIVE: string
}>

/** Параметры landing.syspage.getSpecialPage. */
export interface iBXRestParamLandingSyspageGetSpecialPage {
  siteId: number
  type: string
  additional?: {
    SECTION?: string
    [field: string]: unknown
  }
}

/** Результат landing.syspage.getSpecialPage. */
export type iBXRestLandingSyspageGetSpecialPageResult = string | null

/** Параметры landing.syspage.set. */
export interface iBXRestParamLandingSyspageSet {
  id: number
  type: string
  lid?: number
}
