/** Параметры landing.role.enable. */
export interface iBXRestParamLandingRoleEnable {
  scope?: string
  mode: boolean | number
}

/** Параметры landing.role.getList. */
export interface iBXRestParamLandingRoleGetList {
  scope?: string
}

/** Результат landing.role.getList. */
export type iBXRestLandingRoleGetListResult = {
  ID: string
  TITLE: string
  XML_ID: string
}[]

/** Параметры landing.role.getRights. */
export interface iBXRestParamLandingRoleGetRights {
  scope?: string
  id: number
}

/** Результат landing.role.getRights. */
export type iBXRestLandingRoleGetRightsResult = Record<string, string[]>

/** Параметры landing.role.setAccessCodes. */
export interface iBXRestParamLandingRoleSetAccessCodes {
  scope?: string
  id: number
  codes?: string[]
}

/** Параметры landing.role.setRights. */
export interface iBXRestParamLandingRoleSetRights {
  scope?: string
  id: number
  rights: Record<string, ('denied' | 'read' | 'edit' | 'sett' | 'public' | 'delete')[]>
  additional?: string[]
}
