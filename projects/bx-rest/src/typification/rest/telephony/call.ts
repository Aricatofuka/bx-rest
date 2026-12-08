/** Параметры telephony.call.attachTranscription. */
export interface iBXRestParamTelephonyCallAttachTranscription {
  CALL_ID: string
  MESSAGES: {
    SIDE: string
    START_TIME: number
    STOP_TIME: number
    MESSAGE: string
  }[]
  COST?: number
  COST_CURRENCY?: string
}

/** Результат telephony.call.attachTranscription. */
export interface iBXRestTelephonyCallAttachTranscriptionResult {
  TRANSCRIPT_ID: number
}
