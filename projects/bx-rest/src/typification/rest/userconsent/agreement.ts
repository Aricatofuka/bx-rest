/** Результат userconsent.agreement.list. */
export type iBXRestUserconsentAgreementListResult = {
  ACTIVE: string
  ID: string
  LANGUAGE_ID: string | null
  NAME: string
}[]

/** Параметры userconsent.agreement.text. */
export interface iBXRestParamUserconsentAgreementText {
  id: number
  replace?: {
    button_caption?: string
    fields?: {
      COMPANY_NAME?: string
      COMPANY_ADDRESS?: string
      PURPOSES?: string
      THIRD_PARTIES?: string
      EMAIL?: string
    }
    [field: string]: unknown
  }
}

/** Подпись кнопки и сформированный текст соглашения. */
export interface iBXRestUserconsentAgreementTextResult {
  LABEL: string
  TEXT: string
}
