/** Параметры imconnector.chat.name.set. */
export interface iBXRestParamImconnectorChatNameSet {
  CONNECTOR: string
  LINE: number
  CHAT_ID: string
  NAME: string
  USER_ID?: string
}

/** Результат imconnector.chat.name.set. */
export interface iBXRestImconnectorChatNameSetResult {
  DATA: {
    RESULT: Record<string, unknown>
  }
  SUCCESS: boolean
}
