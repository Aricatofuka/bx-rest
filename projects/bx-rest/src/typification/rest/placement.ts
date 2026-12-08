export interface iBXRestPlacementEn {
  TITLE?: string
  DESCRIPTION?: string
  GROUP_NAME?: string
}

/** Параметры placement.bind. */
export interface iBXRestParamPlacementBind {
  PLACEMENT: string
  HANDLER: string
  TITLE?: string
  DESCRIPTION?: string
  GROUP_NAME?: string
  LANG_ALL?: {
    en?: iBXRestPlacementEn
    ru?: iBXRestPlacementEn
    de?: iBXRestPlacementEn
    [field: string]: unknown
  }
  OPTIONS?: {
    errorHandlerUrl?: string
    [field: string]: unknown
  }
  ICON?: Record<string, unknown>
  USER_ID?: number
}

/** Результат placement.get. */
export type iBXRestPlacementGetResult = {
  description: string
  handler: string
  id: number
  langAll: Record<string, {
    TITLE: string
    DESCRIPTION: string
    GROUP_NAME: string
  }>
  options: Record<string, string> | unknown[] | {
    extranet?: string
    context?: string
    role?: string
    errorHandlerUrl?: string
  }
  placement: string
  title: string
  userId: number
}[]

/** Параметры placement.list. */
export interface iBXRestParamPlacementList {
  SCOPE?: string
  FULL?: boolean
}

/** Результат placement.list. */
export type iBXRestPlacementListResult = string[]

/** Параметры placement.unbind. */
export interface iBXRestParamPlacementUnbind {
  PLACEMENT: string
  HANDLER?: string
  USER_ID?: number
}

/** Результат placement.unbind. */
export interface iBXRestPlacementUnbindResult {
  count: number
}
