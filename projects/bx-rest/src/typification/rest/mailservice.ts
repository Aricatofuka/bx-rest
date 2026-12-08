/** Параметры mailservice.add. */
export interface iBXRestParamMailserviceAdd {
  NAME: string
  ACTIVE?: string
  SERVER?: string
  PORT?: number
  ENCRYPTION: string
  LINK?: string
  ICON?: unknown[] | number
  SORT?: number
}

/** Параметры mailservice.delete. */
export interface iBXRestParamMailserviceDelete {
  ID: number
}

/** Результат mailservice.fields. */
export type iBXRestMailserviceFieldsResult = Record<string, string>

/** Результат mailservice.get. */
export interface iBXRestMailserviceGetResult {
  ACTIVE: string
  ENCRYPTION: string
  ICON: string | null
  ID: string
  LINK: string
  NAME: string
  PORT: string
  SERVER: string
  SITE_ID: string
  SMTP_ENCRYPTION: string | null
  SMTP_LOGIN_AS_IMAP: string
  SMTP_PASSWORD_AS_IMAP: string
  SMTP_PORT: string | null
  SMTP_SERVER: string | null
  SORT: string
  UPLOAD_OUTGOING: string | null
}

/** Результат mailservice.list. */
export type iBXRestMailserviceListResult = {
  ID: string
  SITE_ID: string
  ACTIVE: string
  SORT: string
  NAME: string
  SERVER: string
  PORT: string | null
  ENCRYPTION: string | null
  LINK: string | null
  ICON: string | null
  SMTP_SERVER: string | null
  SMTP_PORT: string | null
  SMTP_LOGIN_AS_IMAP: string
  SMTP_PASSWORD_AS_IMAP: string
  SMTP_ENCRYPTION: string | null
  UPLOAD_OUTGOING: string | null
}[]

/** Параметры mailservice.update. */
export interface iBXRestParamMailserviceUpdate {
  ID: number
  ACTIVE?: string
  NAME?: string
  SERVER?: string
  PORT?: number
  ENCRYPTION?: string
  LINK?: string
  ICON?: unknown[] | number
  SORT?: number
}
