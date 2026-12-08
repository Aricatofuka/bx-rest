/** Параметры userfieldtype.add. */
export interface iBXRestParamUserfieldtypeAdd {
  USER_TYPE_ID: string
  HANDLER: string
  TITLE?: string
  DESCRIPTION?: string
  OPTIONS?: {
    height?: number
    [field: string]: unknown
  }
  LANG_ALL?: Record<string, unknown>
}

/** Параметры userfieldtype.delete. */
export interface iBXRestParamUserfieldtypeDelete {
  USER_TYPE_ID: string
}

/** Результат userfieldtype.list. */
export interface iBXRestUserfieldtypeListResult {
  DESCRIPTION: string
  HANDLER: string
  TITLE: string
  USER_TYPE_ID: string
}

/** Параметры userfieldtype.update. */
export interface iBXRestParamUserfieldtypeUpdate {
  USER_TYPE_ID: string
  HANDLER?: string
  TITLE?: string
  DESCRIPTION?: string
  OPTIONS?: {
    height?: number
    [field: string]: unknown
  }
  LANG_ALL?: Record<string, unknown>
}
