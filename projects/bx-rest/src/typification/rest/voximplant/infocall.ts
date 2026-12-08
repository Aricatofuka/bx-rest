/** Параметры voximplant.infocall.startwithsound. */
export interface iBXRestParamVoximplantInfocallStartwithsound {
  FROM_LINE: string
  TO_NUMBER: string
  URL: string
}

/** Результат voximplant.infocall.startwithsound. */
export interface iBXRestVoximplantInfocallStartwithsoundResult {
  CALL_ID: string
  RESULT: boolean
}

/** Параметры voximplant.infocall.startwithtext. */
export interface iBXRestParamVoximplantInfocallStartwithtext {
  FROM_LINE: string
  TO_NUMBER: string
  TEXT_TO_PRONOUNCE: string
  VOICE?: string
}
