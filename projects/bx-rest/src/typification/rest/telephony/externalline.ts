/** Параметры telephony.externalLine.add. */
export interface iBXRestParamTelephonyExternalLineAdd {
  NUMBER: string
  NAME?: string
  CRM_AUTO_CREATE?: string
}

/** Результат telephony.externalLine.add. */
export interface iBXRestTelephonyExternalLineAddResult {
  ID: number
}

/** Параметры telephony.externalLine.delete. */
export interface iBXRestParamTelephonyExternalLineDelete {
  NUMBER: string
}

/** Результат telephony.externalLine.delete. */
export type iBXRestTelephonyExternalLineDeleteResult = never[]

/** Результат telephony.externalLine.get. */
export type iBXRestTelephonyExternalLineGetResult = {
  CRM_AUTO_CREATE: string
  NAME: string | null
  NUMBER: string
}[]

/** Результат telephony.externalLine.update. */
export interface iBXRestTelephonyExternalLineUpdateResult {
  ID: string
}
