export interface iBXRestMailMessageBindings {
  type: 'crm' | 'task' | 'chat' | 'calendarEvent' | 'blogPost'
  entityTypeId?: number
  entityId: number
}

/** Параметры mail.message.createcalendarevent. */
export interface iBXRestParamMailMessageCreatecalendarevent {
  messageId: number
  dateFrom: string
  dateTo: string
  name?: string
  description?: string
}

/** Результат mail.message.createcalendarevent. */
export interface iBXRestMailMessageCreatecalendareventResult {
  eventId: number
  messageId: number
  success: boolean
}

/** Параметры mail.message.createchat. */
export interface iBXRestParamMailMessageCreatechat {
  messageId: number
}

/** Результат mail.message.createchat. */
export interface iBXRestMailMessageCreatechatResult {
  chatId: number
  existing: boolean
  messageId: number
  success: boolean
}

/** Результат mail.message.createcrmactivity. */
export interface iBXRestMailMessageCreatecrmactivityResult {
  result: boolean
}

/** Параметры mail.message.createfeedpost. */
export interface iBXRestParamMailMessageCreatefeedpost {
  messageId: number
  title?: string
}

/** Результат mail.message.createfeedpost. */
export interface iBXRestMailMessageCreatefeedpostResult {
  messageId: number
  postId: number
  success: boolean
}

/** Параметры mail.message.createtask. */
export interface iBXRestParamMailMessageCreatetask {
  messageId: number
  title?: string
  responsibleId?: number
  description?: string
}

/** Результат mail.message.createtask. */
export interface iBXRestMailMessageCreatetaskResult {
  messageId: number
  success: boolean
  taskId: number
}

/** Параметры mail.message.forward. */
export interface iBXRestParamMailMessageForward {
  forwardMessageId: number
  from: string
  to: string[]
  subject: string
  body: string
  cc?: unknown[]
  bcc?: unknown[]
  mailboxId?: number
  senderId?: number
}

/** Результат mail.message.forward. */
export interface iBXRestMailMessageForwardResult {
  success: boolean
  to: string[]
}

/** Результат mail.message.get. */
export interface iBXRestMailMessageGetResult {
  item: {
    bindings: iBXRestMailMessageBindings[]
    body: string
    cc: string
    date: string
    from: string
    hasAttachments: boolean
    id: number
    isSeen: boolean
    mailboxEmail: string
    mailboxId: number
    subject: string
    to: string
    url: string
  }
}

/** Параметры mail.message.list. */
export interface iBXRestParamMailMessageList {
  mailboxId?: number
  searchQuery?: string
  dateFrom?: string
  dateTo?: string
  isSeen?: boolean
  hasAttachments?: boolean
  folder?: string
  select?: string[]
  pagination?: {
    page?: number
    limit?: number
    offset?: number
    [field: string]: unknown
  }
}

/** Результат mail.message.list. */
export interface iBXRestMailMessageListResult {
  items: {
    bindings?: iBXRestMailMessageBindings[]
    body?: string | null
    cc?: string | null
    date?: string
    from?: string
    hasAttachments?: boolean
    id?: number
    isSeen?: boolean
    mailboxEmail?: string
    mailboxId?: number
    subject?: string
    to?: string
    url?: string
  }[]
}

/** Параметры mail.message.movetofolder. */
export interface iBXRestParamMailMessageMovetofolder {
  messageIds: number[]
  action: string
  folder?: string
}

/** Результат mail.message.movetofolder. */
export interface iBXRestMailMessageMovetofolderResult {
  action: string
  movedCount: number
  success: boolean
}

/** Результат mail.message.removecrmactivity. */
export interface iBXRestMailMessageRemovecrmactivityResult {
  complete: boolean
  deletedCount: number
  result: boolean
  totalCount: number
}

/** Параметры mail.message.reply. */
export interface iBXRestParamMailMessageReply {
  replyToMessageId: number
  from: string
  to: string[]
  subject: string
  body: string
  cc?: unknown[]
  bcc?: unknown[]
  mailboxId?: number
  senderId?: number
}

/** Параметры mail.message.send. */
export interface iBXRestParamMailMessageSend {
  from: string
  to: string[]
  subject: string
  body: string
  cc?: unknown[]
  bcc?: unknown[]
  mailboxId?: number
  senderId?: number
}

/** Параметры mail.message.thread. */
export interface iBXRestParamMailMessageThread {
  id: number
  limit?: number
  offset?: number
  withBodies?: boolean
}

/** Результат mail.message.thread. */
export type iBXRestMailMessageThreadResult = {
  body?: string
  bodyLength?: number
  cc: string
  date: string
  from: string
  id: number
  subject: string
  to: string
  truncated?: boolean
}[]
