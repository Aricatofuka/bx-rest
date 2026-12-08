/** Параметры sign.b2e.mysafe.tail. */
export interface iBXRestParamSignB2eMysafeTail {
  limit?: number
  offset?: number
}

/** Результат sign.b2e.mysafe.tail. */
export type iBXRestSignB2eMysafeTailResult = {
  create_date: string | null
  creator_id: number
  file_url: string
  id: number
  member_id: number
  role: string
  signed_date: string | null
  title: string
}[]
