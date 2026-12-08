/** Параметры imbot.v2.Chat.message.delete. */
export interface iBXRestParamImbotV2ChatMessageDelete {
  botId: number
  botToken?: string
  messageId: number
  complete?: boolean
}

/** Результат imbot.v2.Chat.message.delete. */
export interface iBXRestImbotV2ChatMessageDeleteResult {
  result: boolean
}

/** Параметры imbot.v2.Chat.message.get. */
export interface iBXRestParamImbotV2ChatMessageGet {
  botId: number
  botToken?: string
  messageId: number
}

/** Результат imbot.v2.Chat.message.get. */
export interface iBXRestImbotV2ChatMessageGetResult {
  message: {
    authorId: number
    chatId: number
    id: number
    text: string
    date?: string
    forward?: null
    isSystem?: boolean
    params?: unknown[]
    uuid?: null
    viewedByOthers?: boolean
  }
  user: {
    id: number | null
    name: string
    active?: boolean
    bot?: boolean
    type?: string
  }
}

/** Параметры imbot.v2.Chat.message.getContext. */
export interface iBXRestParamImbotV2ChatMessageGetContext {
  botId: number
  botToken?: string
  messageId: number
  range?: number
}

/** Результат imbot.v2.Chat.message.getContext. */
export interface iBXRestImbotV2ChatMessageGetContextResult {
  hasNextPage: boolean
  hasPrevPage: boolean
  messages: {
    authorId: number
    id: number
    text: string
    chatId?: number
    date?: string
    forward?: null
    isSystem?: boolean
    params?: unknown[]
    uuid?: null
    viewedByOthers?: boolean
  }[]
  users?: {
    id: number
    active: boolean
    name: string
    bot: boolean
    type: string
  }[]
}

/** Параметры imbot.v2.Chat.message.read. */
export interface iBXRestParamImbotV2ChatMessageRead {
  botId: number
  botToken?: string
  dialogId: string
  messageId?: number
}

/** Результат imbot.v2.Chat.message.read. */
export interface iBXRestImbotV2ChatMessageReadResult {
  chatId: number
  lastId: number
  counter: number
  viewedMessages: number[]
}

/** Параметры imbot.v2.Chat.message.send. */
export interface iBXRestParamImbotV2ChatMessageSend {
  botId: number
  botToken?: string
  dialogId: string
  fields?: {
    message?: string
    attach?: Record<string, unknown>
    keyboard?: {
      TEXT?: string
      LINK?: string
      BG_COLOR_TOKEN?: string
      [field: string]: unknown
    }[]
    system?: boolean
    urlPreview?: boolean
    replyId?: number
    templateId?: string
    forwardIds?: Record<string, unknown>
  }
}

/** Результат imbot.v2.Chat.message.send. */
export interface iBXRestImbotV2ChatMessageSendResult {
  id: number
  uuidMap: unknown[]
  failureMap: unknown[]
}

/** Параметры imbot.v2.Chat.message.update. */
export interface iBXRestParamImbotV2ChatMessageUpdate {
  botId: number
  botToken?: string
  messageId: number
  fields: {
    message?: string
    attach?: Record<string, unknown>
    keyboard?: unknown[]
    urlPreview?: string
  }
}
