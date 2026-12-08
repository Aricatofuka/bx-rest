/** Результат sale.paysystem.settings.get. */
export type iBXRestSalePaysystemSettingsGetResult = Record<string, string>

/** Параметры sale.paysystem.settings.update. */
export interface iBXRestParamSalePaysystemSettingsUpdate {
  ID: number
  PERSON_TYPE_ID?: number
  SETTINGS: {
    REST_SERVICE_KEY_IFRAME?: {
      TYPE?: string
      VALUE?: string
    }
    [field: string]: unknown
  }
}
