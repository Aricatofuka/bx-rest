/** Результат mail.mailbox.get. */
export interface iBXRestMailMailboxGetResult {
  item: {
    email?: string
    id?: number
    name?: string
    senderName?: string
  }
}

/** Параметры mail.mailbox.list. */
export interface iBXRestParamMailMailboxList {
  name?: string
  email?: string
  pagination?: {
    page?: number
    limit?: number
    offset?: number
    [field: string]: unknown
  }
}

/** Результат mail.mailbox.list. */
export interface iBXRestMailMailboxListResult {
  items: {
    email: string
    id: number
    name: string
    senderName: string
  }[]
}

/** Параметры mail.mailbox.senders. */
export interface iBXRestParamMailMailboxSenders {
  pagination?: {
    page?: number
    limit?: number
    offset?: number
    [field: string]: unknown
  }
}

/** Результат mail.mailbox.senders. */
export interface iBXRestMailMailboxSendersResult {
  items: {
    email: string
    name: string
    sender: string
  }[]
}
