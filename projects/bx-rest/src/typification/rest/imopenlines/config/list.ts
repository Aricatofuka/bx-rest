import type { iBXRestParamSort } from '../../base/sort'

/** Параметры imopenlines.config.list.get. */
export interface iBXRestParamImopenlinesConfigListGet {
  PARAMS?: {
    select?: string[]
    order?: Record<string, iBXRestParamSort>
    filter?: {
      ACTIVE?: string
      [field: string]: unknown
    }
    limit?: number
    offset?: number
  }
  OPTIONS?: {
    QUEUE?: string
    CONFIG_QUEUE?: string
    CHECK_PERMISSION?: string
  }
}

/** Результат imopenlines.config.list.get. */
export type iBXRestImopenlinesConfigListGetResult = {
  ACTIVE: string
  CONFIG_QUEUE?: {
    ENTITY_ID: string
    ENTITY_TYPE: string
  }[]
  ID: string
  LINE_NAME: string
  QUEUE?: (number | string)[]
  QUEUE_USERS_FIELDS?: Record<string, {
    USER_NAME: string | null
    USER_WORK_POSITION: string | null
    USER_AVATAR: string | null
    USER_AVATAR_ID: number | string | null
  }>
}[]
