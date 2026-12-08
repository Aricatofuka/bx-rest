/** Параметры ai.engine.list. */
export interface iBXRestParamAiEngineList {
  filter?: {
    ID?: number
    APP_CODE?: string
    NAME?: string
    CODE?: string
    CATEGORY?: string
    COMPLETIONS_URL?: string
    DATE_CREATE?: string
    '=CATEGORY'?: string
  }
  limit?: number
}

/** Результат ai.engine.list. */
export type iBXRestAiEngineListResult = {
  app_code: string | null
  category: string
  code: string
  completions_url: string
  date_create: number
  id: number
  name: string
  settings: Record<string, unknown>
}[]

/** Параметры ai.engine.register. */
export interface iBXRestParamAiEngineRegister {
  name: string
  code: string
  category: string
  completions_url: string
  settings?: {
    code_alias?: string
    model_context_type?: string
    model_context_limit?: number
  }
}

/** Параметры ai.engine.unregister. */
export interface iBXRestParamAiEngineUnregister {
  code: string
}
