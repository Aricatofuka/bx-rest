export type iBXRestImbotV2BotBackground =
  | 'azure'
  | 'mint'
  | 'steel'
  | 'slate'
  | 'teal'
  | 'cornflower'
  | 'sky'
  | 'peach'
  | 'frost'

export interface iBXRestImbotV2BotUsers {
  id: number
  name: string
  active?: boolean
  bot?: boolean
  type?: string
}

export interface iBXRestImbotV2Bot {
  code: string
  id: number
  type: string
  backgroundId?: null
  countChat?: number
  countCommand?: number
  countMessage?: number
  countUser?: number
  eventMode?: string
  isHidden?: boolean
  isReactionsEnabled?: boolean
  isSupportOpenline?: boolean
  language?: string
  moduleId?: string
}

/** Результат imbot.v2.Bot.get. */
export interface iBXRestImbotV2BotGetResult {
  bot: iBXRestImbotV2Bot
  users: iBXRestImbotV2BotUsers[]
}

/** Параметры imbot.v2.Bot.list. */
export interface iBXRestParamImbotV2BotList {
  botToken?: string
  filter?: {
    type?: string
    [field: string]: unknown
  }
  limit?: number
  offset?: number
}

/** Результат imbot.v2.Bot.list. */
export interface iBXRestImbotV2BotListResult {
  bots: iBXRestImbotV2Bot[]
  hasNextPage: boolean
  users: iBXRestImbotV2BotUsers[]
}

/** Параметры imbot.v2.Bot.register. */
export interface iBXRestParamImbotV2BotRegister {
  fields: {
    code: string
    botToken?: string
    properties: {
      name: string
      lastName?: string
      workPosition?: string
      color?: string
      gender?: string
      avatar?: unknown
    }
    type?: string
    eventMode?: string
    webhookUrl?: string
    isHidden?: boolean
    isReactionsEnabled?: boolean
    isSupportOpenline?: boolean
    backgroundId?: iBXRestImbotV2BotBackground
  }
}

/** Результат imbot.v2.Bot.register. */
export interface iBXRestImbotV2BotRegisterResult {
  bot: {
    id: number
    code: string
    type: string
    isHidden: boolean
    isSupportOpenline: boolean
    isReactionsEnabled: boolean
    backgroundId: null
    language: string
    moduleId: string
    eventMode: string
    countMessage: number
    countCommand: number
    countChat: number
    countUser: number
  }
  users: {
    id: number
    active: boolean
    name: string
    firstName: string
    lastName: string
    workPosition: string
    color: string
    avatar: string
    gender: string
    birthday: string
    extranet: boolean
    bot: boolean
    connector: boolean
    externalAuthId: string
    status: string
    idle: boolean
    lastActivityDate: string
    absent: boolean
    departments: number[]
    phones: boolean
    type: string
  }[]
}

/** Параметры imbot.v2.Bot.unregister. */
export interface iBXRestParamImbotV2BotUnregister {
  botId: number
  botToken?: string
}

/** Результат imbot.v2.Bot.unregister. */
export interface iBXRestImbotV2BotUnregisterResult {
  result: boolean
}

/** Параметры imbot.v2.Bot.update. */
export interface iBXRestParamImbotV2BotUpdate {
  botId: number
  botToken?: string
  fields: {
    properties?: {
      name?: string
      lastName?: string
      workPosition?: string
      color?: string
      gender?: string
      avatar?: unknown
    }
    isHidden?: boolean
    isReactionsEnabled?: boolean
    isSupportOpenline?: boolean
    backgroundId?: string
    eventMode?: string
    webhookUrl?: string
    botToken?: string
  }
}

/** Результат imbot.v2.Bot.update. */
export interface iBXRestImbotV2BotUpdateResult {
  bot: {
    id: number
    isHidden: boolean
    backgroundId?: null
    code?: string
    countChat?: number
    countCommand?: number
    countMessage?: number
    countUser?: number
    eventMode?: string
    isReactionsEnabled?: boolean
    isSupportOpenline?: boolean
    language?: string
    moduleId?: string
    type?: string
  }
  users?: {
    id: number
    active: boolean
    name: string
    bot: boolean
    type: string
  }[]
}
