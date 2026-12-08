/** Параметры voximplant.user.activatephone. */
export interface iBXRestParamVoximplantUserActivatephone {
  USER_ID: number
}

/** Параметры voximplant.user.get. */
export interface iBXRestParamVoximplantUserGet {
  USER_ID: number[]
}

/** Результат voximplant.user.get. */
export type iBXRestVoximplantUserGetResult = {
  DEFAULT_LINE: string | null
  ID: string
  INNER_NUMBER: string | null
  PHONE_ENABLED: string
  SIP_LOGIN: string
  SIP_PASSWORD: string | null
  SIP_SERVER: string
}[]
