export interface iBXRestVoximplantSipFILTER {
  ID?: number | number[]
  TYPE?: string
  TITLE?: string
  CONFIG_ID?: number | number[]
  REG_ID?: number
  APP_ID?: string
  SERVER?: string
  LOGIN?: string
  PASSWORD?: string
  INCOMING_SERVER?: string
  INCOMING_LOGIN?: string
  INCOMING_PASSWORD?: string
  AUTH_USER?: string
  OUTBOUND_PROXY?: string
  DETECT_LINE_NUMBER?: string
  LINE_DETECT_HEADER_ORDER?: string
  REGISTRATION_STATUS_CODE?: number
  REGISTRATION_ERROR_MESSAGE?: string
}

/** Параметры voximplant.sip.add. */
export interface iBXRestParamVoximplantSipAdd {
  SERVER: string
  LOGIN: string
  PASSWORD?: string
  TYPE?: string
  TITLE?: string
}

/** Результат voximplant.sip.add. */
export interface iBXRestVoximplantSipAddResult {
  AUTH_USER: string | null
  CONFIG_ID: string
  DETECT_LINE_NUMBER: string
  ID: string
  INCOMING_LOGIN?: string
  INCOMING_PASSWORD?: string
  INCOMING_SERVER?: string
  LINE_DETECT_HEADER_ORDER: string
  LOGIN: string
  OUTBOUND_PROXY: string | null
  PASSWORD: string
  REG_ID?: number
  REGISTRATION_ERROR_MESSAGE: string | null
  REGISTRATION_STATUS_CODE: number | null
  SERVER: string
  TITLE: string
  TYPE: string
}

/** Параметры voximplant.sip.delete. */
export interface iBXRestParamVoximplantSipDelete {
  CONFIG_ID: number
}

/** Параметры voximplant.sip.get. */
export interface iBXRestParamVoximplantSipGet {
  FILTER?: iBXRestVoximplantSipFILTER
  SORT?: keyof iBXRestVoximplantSipFILTER
  ORDER?: 'ASC' | 'DESC'
  start?: number
}

/** Результат voximplant.sip.get. */
export type iBXRestVoximplantSipGetResult = {
  AUTH_USER: string | null
  CONFIG_ID: string
  DETECT_LINE_NUMBER: string
  INCOMING_LOGIN?: string
  INCOMING_PASSWORD?: string
  INCOMING_SERVER?: string
  LINE_DETECT_HEADER_ORDER: string
  LOGIN: string
  OUTBOUND_PROXY: string | null
  PASSWORD: string
  REG_ID?: string
  REGISTRATION_ERROR_MESSAGE: string | null
  REGISTRATION_STATUS_CODE: string
  SERVER: string
  TITLE: string
  TYPE: string
}[]

/** Параметры voximplant.sip.status. */
export interface iBXRestParamVoximplantSipStatus {
  REG_ID: number
}

/** Результат voximplant.sip.status. */
export interface iBXRestVoximplantSipStatusResult {
  ERROR_MESSAGE: string
  LAST_UPDATED: string
  REG_ID: number
  STATUS_CODE: number
  STATUS_RESULT: 'success' | 'error' | 'in_progress' | 'wait'
}

/** Параметры voximplant.sip.update. */
export interface iBXRestParamVoximplantSipUpdate {
  CONFIG_ID: number
  TITLE?: string
  SERVER?: string
  LOGIN?: string
  PASSWORD?: string
}
