/** Параметры telephony.externalCall.attachRecord. */
export interface iBXRestParamTelephonyExternalCallAttachRecord {
  CALL_ID: string
  RECORD_URL?: string
  FILENAME?: string
  FILE_CONTENT?: string
}

/** Результат telephony.externalCall.attachRecord. */
export interface iBXRestTelephonyExternalCallAttachRecordResult {
  fieldName?: string
  FILE_ID?: number
  uploadUrl?: string
}

/** Пользователя можно указать по ID или внутреннему номеру. */
export type iBXRestTelephonyExternalCallUser =
  | { USER_ID: number; USER_PHONE_INNER?: string | string[] }
  | { USER_ID?: number; USER_PHONE_INNER: string | string[] }

/** Параметры telephony.externalCall.finish. */
export type iBXRestParamTelephonyExternalCallFinish = iBXRestTelephonyExternalCallUser & {
  CALL_ID: string
  DURATION?: number
  COST?: number
  COST_CURRENCY?: string
  STATUS_CODE?: string
  FAILED_REASON?: string
  RECORD_URL?: string
  VOTE?: 0 | 1 | 2 | 3 | 4 | 5 | null
  ADD_TO_CHAT?: number
}

/** Результат telephony.externalCall.finish. */
export interface iBXRestTelephonyExternalCallFinishResult {
  CALL_DURATION: number
  CALL_FAILED_CODE: string
  CALL_FAILED_REASON: string
  CALL_ID: string
  CALL_RECORD_URL?: string
  CALL_START_DATE: Record<string, never>
  CALL_STATUS: number
  CALL_VOTE: number
  COMMENT: string | null
  COST: number
  COST_CURRENCY: string
  CRM_ACTIVITY_ID: number | null
  CRM_ENTITY_ID?: number
  CRM_ENTITY_TYPE?: string
  ERRORS?: {
    ACTIVITY_CREATION?: string
  }
  EXTERNAL_CALL_ID: string | null
  ID: number
  INCOMING: string
  PHONE_NUMBER: string
  PORTAL_NUMBER: string
  PORTAL_USER_ID: number
  REST_APP_ID: string | null
  REST_APP_NAME: string
}

/** Параметры telephony.externalCall.hide. */
export interface iBXRestParamTelephonyExternalCallHide {
  CALL_ID: string
  USER_ID?: number
}

/** Параметры telephony.externalCall.register. */
export type iBXRestParamTelephonyExternalCallRegister = iBXRestTelephonyExternalCallUser & {
  PHONE_NUMBER: string
  TYPE: number
  CALL_START_DATE?: string
  CRM_CREATE?: number
  CRM_SOURCE?: string
  CRM_ENTITY_TYPE?: string
  CRM_ENTITY_ID?: number
  SHOW?: number
  ADD_TO_CHAT?: number
  CALL_LIST_ID?: number
  LINE_NUMBER?: string
  EXTERNAL_CALL_ID?: string
}

/** Результат telephony.externalCall.register. */
export interface iBXRestTelephonyExternalCallRegisterResult {
  CALL_ID: string
  CRM_CREATED_ENTITIES: {
    ENTITY_TYPE: string
    ENTITY_ID: number
  }[]
  CRM_CREATED_LEAD: number | null
  CRM_ENTITY_ID: number | null
  CRM_ENTITY_TYPE: string | null
  LEAD_CREATION_ERROR?: string
}

/** Параметры telephony.externalCall.searchCrmEntities. */
export interface iBXRestParamTelephonyExternalCallSearchCrmEntities {
  PHONE_NUMBER: string
}

/** Результат telephony.externalCall.searchCrmEntities. */
export type iBXRestTelephonyExternalCallSearchCrmEntitiesResult = {
  ASSIGNED_BY: {
    ID: string
    PERSONAL_MOBILE: string | null
    PERSONAL_PHONE: string | null
    TIMEMAN_STATUS: string
    USER_PHONE_INNER: string | null
    WORK_PHONE: string | null
  }
  ASSIGNED_BY_ID: number
  CRM_ENTITY_ID: number
  CRM_ENTITY_TYPE: string
  NAME: string
}[]
