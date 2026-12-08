/** Параметры imconnector.update.messages. */
export interface iBXRestParamImconnectorUpdateMessages {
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
      files?: unknown[]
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

/** Результат imconnector.update.messages. */
export interface iBXRestImconnectorUpdateMessagesResult {
  DATA: {
    RESULT: {
      chat: {
        description: string
        id: string
        name: string
      }
      ERRORS?: string[]
      extra?: {
        skip_phone_validate?: string
        disable_tracker?: string
      }
      message: {
        date: Record<string, unknown>
        files?: unknown[]
        id: string
        text: string
      }
      SUCCESS: boolean
      user: string
    }[]
  }
  SUCCESS: boolean
}
