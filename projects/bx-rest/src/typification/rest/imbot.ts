/** Parameters for `imbot.v2.Bot.get`; identify the bot by ID or code. */
export type iBXRestParamImBotBotGet =
  | { botId: number; code?: string; botToken?: string }
  | { botId?: number; code: string; botToken?: string }

export interface iBXRestParamImBotChatGet {
  botId: number
  botToken?: string
  dialogId: string
}

export interface iBXRestParamImBotCommandList {
  botId: number
  botToken?: string
}

export interface iBXRestParamImBotEventGet {
  botId: number
  botToken?: string
  offset?: number
  limit?: number
  withUserEvents?: boolean
}

export type * from './imbot/v2/bot'
export type * from './imbot/v2/chat'
export type * from './imbot/v2/chat/inputaction'
export type * from './imbot/v2/chat/manager'
export type * from './imbot/v2/chat/message'
export type * from './imbot/v2/chat/message/reaction'
export type * from './imbot/v2/chat/textfield'
export type * from './imbot/v2/chat/user'
export type * from './imbot/v2/command'
export type * from './imbot/v2/event'
export type * from './imbot/v2/file'
export type * from './imbot/v2/revision'
