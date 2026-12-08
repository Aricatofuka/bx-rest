/** Параметры imbot.v2.Chat.manager.add. */
export interface iBXRestParamImbotV2ChatManagerAdd {
  botId: number
  botToken?: string
  dialogId: string
  userIds: number[]
}

/** Результат imbot.v2.Chat.manager.add. */
export interface iBXRestImbotV2ChatManagerAddResult {
  result: boolean
}
