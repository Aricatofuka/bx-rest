/** Параметры imopenlines.bot.session.finish. */
export interface iBXRestParamImopenlinesBotSessionFinish {
  CHAT_ID: number
  CLIENT_ID?: string
}

/** Параметры imopenlines.bot.session.operator. */
export interface iBXRestParamImopenlinesBotSessionOperator {
  CHAT_ID: number
}

/** Параметры imopenlines.bot.session.transfer. */
export interface iBXRestParamImopenlinesBotSessionTransfer {
  CHAT_ID: number
  USER_ID?: number
  QUEUE_ID?: number
  TRANSFER_ID?: string | number
  LEAVE?: string
  CLIENT_ID?: string
}
