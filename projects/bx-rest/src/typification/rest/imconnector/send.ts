/** Параметры imconnector.send.messages. */
export interface iBXRestParamImconnectorSendMessages {
  CONNECTOR: string
  LINE: number
  MESSAGES: {
    user?: {
      id: string
      last_name?: string
      name?: string
      picture?: {
        url?: string
        [field: string]: unknown
      }
      url?: string
      gender?: string
      email?: string
      phone?: string
      skip_phone_validate?: string
    }
    message?: {
      id?: string
      date?: number
      text?: string
      files?: {
        url?: string
        name?: string
        [field: string]: unknown
      }[]
      disable_crm?: string
      user_id?: number
    }
    chat?: {
      id: string
      name?: string
      url?: string
    }
  }[]
}

/** Результат imconnector.send.messages. */
export interface iBXRestImconnectorSendMessagesResult {
  DATA: {
    RESULT: {
      chat: {
        description: string
        id: string
        name: string
      }
      ERRORS?: string[]
      extra: {
        disable_tracker?: string
        skip_phone_validate?: string
      }
      message: {
        date: Record<string, unknown>
        files: unknown[]
        id: string
        text: string
      }
      session?: {
        CHAT_ID: string
        ID: string
      }
      SUCCESS: boolean
      user: string
    }[]
  }
  SUCCESS: boolean
}
