/** Параметры imconnector.delete.messages. */
export interface iBXRestParamImconnectorDeleteMessages {
  CONNECTOR: string
  LINE: number
  MESSAGES: {
    user?: {
      id: string
    }
    message?: {
      id: string
    }
    chat?: {
      id: string
    }
  }[]
}

/** Результат imconnector.delete.messages. */
export interface iBXRestImconnectorDeleteMessagesResult {
  DATA: {
    RESULT: {
      chat: {
        description?: string
        id: string
      }
      ERRORS?: string[]
      message: {
        date?: number
        files?: unknown[]
        id: string
        text?: string
      }
      SUCCESS: boolean
      user: string
    }[]
  }
  SUCCESS: boolean
}
