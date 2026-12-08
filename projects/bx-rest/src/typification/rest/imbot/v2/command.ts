export interface iBXRestImbotV2Command {
  id: number
  botId: number
  command: string
  common: boolean
  hidden: boolean
  extranetSupport: boolean
}

/** Параметры imbot.v2.Command.answer. */
export interface iBXRestParamImbotV2CommandAnswer {
  botId: number
  botToken?: string
  commandId: number
  messageId: number
  dialogId: string
  fields?: {
    message?: string
    attach?: Record<string, unknown>
    keyboard?: unknown[]
    system?: boolean
    urlPreview?: boolean
  }
}

/** Результат imbot.v2.Command.answer. */
export interface iBXRestImbotV2CommandAnswerResult {
  result: boolean
}

/** Результат imbot.v2.Command.list. */
export interface iBXRestImbotV2CommandListResult {
  commands: {
    id: number
    botId: number
    command: string
    title: string
    params: string
    common: boolean
    hidden: boolean
    extranetSupport: boolean
    category: string
    context: string
  }[]
}

/** Параметры imbot.v2.Command.register. */
export interface iBXRestParamImbotV2CommandRegister {
  botId: number
  botToken?: string
  fields: {
    command: string
    title?: {
      en?: string
      de?: string
      [field: string]: unknown
    }
    params?: {
      en?: string
      de?: string
      [field: string]: unknown
    }
    common?: boolean
    hidden?: boolean
    extranetSupport?: boolean
  }
}

/** Результат imbot.v2.Command.register. */
export interface iBXRestImbotV2CommandRegisterResult {
  command: iBXRestImbotV2Command
}

/** Параметры imbot.v2.Command.unregister. */
export interface iBXRestParamImbotV2CommandUnregister {
  botId: number
  botToken?: string
  commandId: number
}

/** Параметры imbot.v2.Command.update. */
export interface iBXRestParamImbotV2CommandUpdate {
  botId: number
  botToken?: string
  commandId: number
  fields: {
    command?: string
    title?: {
      en?: string | null
      de?: string
      [field: string]: unknown
    }
    params?: Record<string, unknown>
    common?: boolean
    hidden?: boolean
    extranetSupport?: boolean
  }
}
