export type iBXRestImbotV2ChatInputActionStatus =
  | 'IMBOT_AGENT_ACTION_THINKING'
  | 'IMBOT_AGENT_ACTION_SEARCHING'
  | 'IMBOT_AGENT_ACTION_GENERATING'
  | 'IMBOT_AGENT_ACTION_ANALYZING'
  | 'IMBOT_AGENT_ACTION_PROCESSING'
  | 'IMBOT_AGENT_ACTION_TRANSLATING'
  | 'IMBOT_AGENT_ACTION_CONNECTING'
  | 'IMBOT_AGENT_ACTION_CHECKING'
  | 'IMBOT_AGENT_ACTION_CALCULATING'
  | 'IMBOT_AGENT_ACTION_READING_DOCS'
  | 'IMBOT_AGENT_ACTION_COMPOSING'

/** Параметры imbot.v2.Chat.inputAction.notify. */
export interface iBXRestParamImbotV2ChatInputActionNotify {
  botId: number
  botToken?: string
  dialogId: string
  statusMessageCode?: iBXRestImbotV2ChatInputActionStatus
  duration?: number
}

/** Результат imbot.v2.Chat.inputAction.notify. */
export interface iBXRestImbotV2ChatInputActionNotifyResult {
  result: boolean
}
