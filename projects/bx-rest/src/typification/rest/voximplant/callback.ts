/** Параметры voximplant.callback.start. */
export interface iBXRestParamVoximplantCallbackStart {
  FROM_LINE: string
  TO_NUMBER: string
  TEXT_TO_PRONOUNCE: string
  VOICE?: string
}

/** Результат voximplant.callback.start. */
export interface iBXRestVoximplantCallbackStartResult {
  CALL_ID: string | null
  RESULT: boolean
}
