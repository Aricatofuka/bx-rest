/** Параметры voximplant.statistic.get. */
export interface iBXRestVoximplantStatisticFilter {
  ID?: number | number[]
  CALL_ID?: string
  EXTERNAL_CALL_ID?: string
  CALL_CATEGORY?: string
  PORTAL_USER_ID?: number
  PORTAL_NUMBER?: string
  PHONE_NUMBER?: string
  CALL_TYPE?: number
  CALL_DURATION?: number
  CALL_START_DATE?: string
  CALL_LOG?: string
  CALL_RECORD_URL?: string
  CALL_VOTE?: number
  COST?: number
  COST_CURRENCY?: string
  CALL_FAILED_CODE?: string
  CALL_FAILED_REASON?: string
  CRM_ENTITY_TYPE?: string
  CRM_ENTITY_ID?: number
  CRM_ACTIVITY_ID?: number
  REST_APP_ID?: number
  REST_APP_NAME?: string
  TRANSCRIPT_ID?: number
  TRANSCRIPT_PENDING?: string
  SESSION_ID?: number
  REDIAL_ATTEMPT?: number
  COMMENT?: string
  RECORD_DURATION?: number
  '>=CALL_START_DATE'?: string
}

export interface iBXRestParamVoximplantStatisticGet {
  FILTER?: iBXRestVoximplantStatisticFilter
  SORT?: Exclude<keyof iBXRestVoximplantStatisticFilter, 'CALL_TYPE' | `CRM_BINDINGS.${string}`>
  ORDER?: 'ASC' | 'DESC'
  start?: number
}

/** Результат voximplant.statistic.get. */
export type iBXRestVoximplantStatisticGetResult = {
  CALL_CATEGORY: string
  CALL_DURATION: string
  CALL_FAILED_CODE: string
  CALL_FAILED_REASON: string
  CALL_ID: string
  CALL_LOG: string | null
  CALL_RECORD_URL: string | null
  CALL_START_DATE: string
  CALL_TYPE: string
  CALL_VOTE: string | null
  COMMENT: string | null
  COST: string
  COST_CURRENCY: string
  CRM_ACTIVITY_ID: string
  CRM_ENTITY_ID: string
  CRM_ENTITY_TYPE: string
  EXTERNAL_CALL_ID: string | null
  ID: string
  PHONE_NUMBER: string
  PORTAL_NUMBER: string
  PORTAL_USER_ID: string
  RECORD_DURATION: string | null
  RECORD_FILE_ID: number | null
  REDIAL_ATTEMPT: string | null
  REST_APP_ID: string | null
  REST_APP_NAME: string | null
  SESSION_ID: string | null
  TRANSCRIPT_ID: string | null
  TRANSCRIPT_PENDING: string
}[]
