/** Parameters for landing block methods. */
export interface iBXRestParamLandingBlockGetList {
  lid: number | number[]
  scope?: string
  params?: {
    edit_mode?: boolean | number
    deleted?: boolean | number
    get_content?: boolean | number
  }
}

export interface iBXRestParamLandingBlockGetManifest {
  scope?: string
  lid: number
  block: number
  params?: {
    edit_mode?: boolean | number
  }
}

/** Parameters for `landing.syspage.get`. */
export interface iBXRestParamLandingSysPageGet {
  id: number
  active?: boolean
}

export type * from './landing/block'
export type * from './landing/demos'
export type * from './landing/landing'
export type * from './landing/repo'
export type * from './landing/repowidget'
export type * from './landing/role'
export type * from './landing/site'
export type * from './landing/syspage'
export type * from './landing/template'
