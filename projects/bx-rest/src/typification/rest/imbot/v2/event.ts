/** Результат imbot.v2.Event.get. */
export interface iBXRestImbotV2EventGetResult {
  events: {
    data: Record<string, unknown>
    date: string
    eventId: number
    type: string
  }[]
  hasMore: boolean
  nextOffset: number
}
