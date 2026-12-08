export interface iBXRestMailRecipientItems {
  email: string
  id: number
  name: string
}

/** Параметры mail.recipient.listcontacts. */
export interface iBXRestParamMailRecipientListcontacts {
  query?: string
  pagination?: {
    page?: number
    limit?: number
    offset?: number
    [field: string]: unknown
  }
}

/** Результат mail.recipient.listcontacts. */
export interface iBXRestMailRecipientListcontactsResult {
  items: iBXRestMailRecipientItems[]
}

/** Параметры mail.recipient.listemployees. */
export interface iBXRestParamMailRecipientListemployees {
  query: string
  pagination?: {
    page?: number
    limit?: number
    offset?: number
    [field: string]: unknown
  }
}
