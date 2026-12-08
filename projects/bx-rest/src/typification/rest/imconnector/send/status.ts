/** Параметры imconnector.send.status.delivery. */
export interface iBXRestParamImconnectorSendStatusDelivery {
  CONNECTOR: string
  LINE: number
  MESSAGES: {
    im: {
      message_id: number
      chat_id?: number
    }
    message?: {
      id?: string[]
      date?: number
    }
    chat?: {
      id?: string
    }
  }[]
}

/** Результат imconnector.send.status.delivery. */
export interface iBXRestImconnectorSendStatusDeliveryResult {
  DATA: unknown[]
  SUCCESS: boolean
}

/** Параметры imconnector.send.status.reading. */
export interface iBXRestParamImconnectorSendStatusReading {
  CONNECTOR: string
  LINE: number
  MESSAGES: {
    im?: {
      message_id?: number
      chat_id?: number
    }
    message?: {
      id?: string[]
    }
    chat?: {
      id?: string
    }
  }[]
}
