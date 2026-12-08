/** Параметры imopenlines.operator.answer. */
export interface iBXRestParamImopenlinesOperatorAnswer {
  CHAT_ID: number
}

/** Параметры imopenlines.operator.transfer. */
export interface iBXRestParamImopenlinesOperatorTransfer {
  CHAT_ID: number
  TRANSFER_ID?: string | number
  USER_ID?: number
  QUEUE_ID?: number
}
