/** Параметры sign.b2e.personal.tail. */
export interface iBXRestParamSignB2ePersonalTail {
  limit?: number
  offset?: number
}

/** Результат sign.b2e.personal.tail. */
export type iBXRestSignB2ePersonalTailResult = {
  file_url: string
  id: number
  signed_date: string | null
  title: string
}[]
