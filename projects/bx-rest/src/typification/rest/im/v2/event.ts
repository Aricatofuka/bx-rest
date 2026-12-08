/** Параметры im.v2.Event.get. */
export interface iBXRestParamImV2EventGet {
  offset?: number
  limit?: number
}

/** Результат im.v2.Event.get. */
export interface iBXRestImV2EventGetResult {
  events: {
    data: Record<string, unknown>
    date: string
    eventId: number
    type: string
  }[]
  hasMore: boolean
  nextOffset: number
}
