import type { iBXRestV3Filter } from '../base/filter-generator'
import type { iBXRestParamSort } from '../base/sort'

/** Параметры main.eventlog.get. */
export interface iBXRestParamMainEventlogGet {
  id: number
  select?: string[]
}

/** Результат main.eventlog.get. */
export interface iBXRestMainEventlogGetResult {
  item: {
    auditTypeId?: string
    description?: string
    guestId?: number
    id?: number
    itemId?: string
    moduleId?: string
    remoteAddr?: string
    requestUri?: string
    severity?: string
    siteId?: string
    timestampX?: string | null
    userAgent?: string
    userId?: number
  }
}

/** Параметры main.eventlog.list. */
export interface iBXRestParamMainEventlogList {
  select?: string[]
  filter?: iBXRestV3Filter
  order?: Record<string, iBXRestParamSort>
  pagination?: {
    page?: number
    limit?: number
    offset?: number
    [field: string]: unknown
  }
}

/** Результат main.eventlog.list. */
export interface iBXRestMainEventlogListResult {
  items: {
    auditTypeId?: string
    description?: string
    guestId?: number
    id?: number
    itemId?: string
    moduleId?: string
    remoteAddr?: string
    requestUri?: string
    severity?: string
    siteId?: string
    timestampX?: string | null
    userAgent?: string
    userId?: number
  }[]
}

/** Параметры main.eventlog.tail. */
export interface iBXRestParamMainEventlogTail {
  select?: string[]
  filter?: iBXRestV3Filter
  cursor?: {
    field?: string
    value?: number
    order?: 'ASC' | 'DESC'
    limit?: number
  }
}

/** Результат main.eventlog.tail. */
export interface iBXRestMainEventlogTailResult {
  items: iBXRestMainEventlogListResult['items']
}
