export interface iBXRestImopenlinesConfigQUEUE {
  ENTITY_TYPE?: string
  ENTITY_ID?: string
}

/** Параметры imopenlines.config.add. */
export interface iBXRestParamImopenlinesConfigAdd {
  PARAMS?: {
    LINE_NAME?: string
    QUEUE?: iBXRestImopenlinesConfigQUEUE[]
    QUEUE_TYPE?: string
    QUEUE_TIME?: number
    NO_ANSWER_TIME?: number
    WELCOME_MESSAGE?: string
    WELCOME_MESSAGE_TEXT?: string
    CRM?: string
    CRM_CREATE?: string
    CRM_SOURCE?: string
    CRM_FORWARD?: string
    MAX_CHAT?: number
    TYPE_MAX_CHAT?: string
    WORKTIME_ENABLE?: string
    WORKTIME_FROM?: string
    WORKTIME_TO?: string
    WORKTIME_TIMEZONE?: string
    WORKTIME_DAYOFF?: string[]
    WORKTIME_DAYOFF_RULE?: string
    WORKTIME_DAYOFF_TEXT?: string
    [field: string]: unknown
  }
}

/** Параметры imopenlines.config.delete. */
export interface iBXRestParamImopenlinesConfigDelete {
  CONFIG_ID: number
}

/** Параметры imopenlines.config.get. */
export interface iBXRestParamImopenlinesConfigGet {
  CONFIG_ID: number
  WITH_QUEUE?: string
  SHOW_OFFLINE?: string
}

/** Результат imopenlines.config.get. */
export interface iBXRestImopenlinesConfigGetResult {
  ACTIVE: string
  CRM: string
  ID: string
  LINE_NAME: string
  NO_ANSWER_TIME: string
  QUEUE: string[]
  QUEUE_ONLINE: string
  QUEUE_TIME: string
  QUEUE_TYPE: string
  WELCOME_BOT_ENABLE: string
  WORKTIME_ENABLE: string
  WORKTIME_TIMEZONE: string
  AGREEMENT_ID?: string
  AGREEMENT_MESSAGE?: string
  AUTO_CLOSE_BOT_ID?: string
  AUTO_CLOSE_FORM_ID?: string
  AUTO_CLOSE_RULE?: string
  AUTO_CLOSE_TEXT?: string
  AUTO_CLOSE_TIME?: string
  AUTO_EXPIRE_TIME?: string
  CATEGORY_ENABLE?: string
  CATEGORY_ID?: string
  CHECK_AVAILABLE?: string
  CLOSE_BOT_ID?: string
  CLOSE_FORM_ID?: string
  CLOSE_RULE?: string
  CLOSE_TEXT?: string
  CONFIRM_CLOSE?: string
  CRM_CHAT_TRACKER?: string
  CRM_CREATE?: string
  CRM_CREATE_SECOND?: string
  CRM_CREATE_THIRD?: string
  CRM_FORWARD?: string
  CRM_SOURCE?: string
  CRM_TRANSFER_CHANGE?: string
  DATE_CREATE?: Record<string, unknown>
  DATE_MODIFY?: Record<string, unknown>
  DEFAULT_OPERATOR_DATA?: unknown[]
  FULL_CLOSE_TIME?: string
  IGNORE_WELCOME_FORM_RESPONSIBLE?: string
  KPI_CHECK_OPERATOR_ACTIVITY?: string
  KPI_FIRST_ANSWER_ALERT?: string
  KPI_FIRST_ANSWER_LIST?: null
  KPI_FIRST_ANSWER_TEXT?: string
  KPI_FIRST_ANSWER_TIME?: string
  KPI_FURTHER_ANSWER_ALERT?: string
  KPI_FURTHER_ANSWER_LIST?: null
  KPI_FURTHER_ANSWER_TEXT?: string
  KPI_FURTHER_ANSWER_TIME?: string
  LANGUAGE_ID?: string
  MAX_CHAT?: string
  MODIFY_USER_ID?: string
  NO_ANSWER_BOT_ID?: string
  NO_ANSWER_FORM_ID?: string
  NO_ANSWER_RULE?: string
  NO_ANSWER_TEXT?: string
  OPERATOR_DATA?: string
  QUEUE_FULL?: Record<string, {
    ID: string
    SORT: string
    USER_ID: string
    DEPARTMENT_ID: string
    USER_NAME: null
    USER_WORK_POSITION: null
    USER_AVATAR: null
    USER_AVATAR_ID: string
  }>
  QUEUE_USERS_FIELDS?: Record<string, {
    USER_NAME: null
    USER_WORK_POSITION: null
    USER_AVATAR: null
    USER_AVATAR_ID: string
  }>
  QUICK_ANSWERS_IBLOCK_ID?: string
  SEND_NOTIFICATION_EMPTY_QUEUE?: string
  SEND_WELCOME_EACH_SESSION?: string
  SESSION_PRIORITY?: string
  SHOW_NOTIFICATION_REDIRECT?: null
  TEMPORARY?: string
  TYPE_MAX_CHAT?: string
  USE_WELCOME_FORM?: string
  VOTE_BEFORE_FINISH?: string
  VOTE_CLOSING_DELAY?: string
  VOTE_MESSAGE?: string
  VOTE_MESSAGE_1_DISLIKE?: string
  VOTE_MESSAGE_1_LIKE?: string
  VOTE_MESSAGE_1_TEXT?: string
  VOTE_MESSAGE_2_DISLIKE?: string
  VOTE_MESSAGE_2_LIKE?: string
  VOTE_MESSAGE_2_TEXT?: string
  VOTE_TIME_LIMIT?: string
  WATCH_TYPING?: string
  WELCOME_BOT_ID?: string
  WELCOME_BOT_JOIN?: string
  WELCOME_BOT_LEFT?: string
  WELCOME_BOT_TIME?: string
  WELCOME_FORM_DELAY?: string
  WELCOME_FORM_ID?: string
  WELCOME_MESSAGE?: string
  WELCOME_MESSAGE_TEXT?: string
  WORKTIME_DAYOFF?: string[]
  WORKTIME_DAYOFF_BOT_ID?: string
  WORKTIME_DAYOFF_FORM_ID?: string
  WORKTIME_DAYOFF_RULE?: string
  WORKTIME_DAYOFF_TEXT?: string
  WORKTIME_FROM?: string
  WORKTIME_HOLIDAYS?: string[]
  WORKTIME_TO?: string
  XML_ID?: null
}

/** Параметры imopenlines.config.update. */
export interface iBXRestParamImopenlinesConfigUpdate {
  CONFIG_ID: number
  PARAMS?: {
    LINE_NAME?: string
    QUEUE?: iBXRestImopenlinesConfigQUEUE[]
    QUEUE_TYPE?: string
    QUEUE_TIME?: number
    NO_ANSWER_TIME?: number
    WELCOME_MESSAGE?: string
    WELCOME_MESSAGE_TEXT?: string
    WORKTIME_ENABLE?: string
    WORKTIME_FROM?: string
    WORKTIME_TO?: string
    WORKTIME_TIMEZONE?: string
    [field: string]: unknown
  }
}
