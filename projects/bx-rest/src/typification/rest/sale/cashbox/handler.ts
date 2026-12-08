import type { iBXRestYesNo } from '../../base/yes-no'

/** Настройка кассы из SETTINGS.CONFIG, индексированная кодом в ITEMS. */
export interface iBXRestSaleCashboxConfigItem {
  TYPE: 'STRING' | 'NUMBER' | 'Y/N' | 'ENUM' | 'DATE'
  LABEL: string
  REQUIRED?: iBXRestYesNo
  DISABLED?: iBXRestYesNo
  MULTIPLE?: iBXRestYesNo
  MULTILINE?: iBXRestYesNo
  OPTIONS?: Record<string, string>
  TIME?: iBXRestYesNo
}

export interface iBXRestSaleCashboxConfigSection {
  LABEL: string
  ITEMS: Record<string, iBXRestSaleCashboxConfigItem>
}

export interface iBXRestSaleCashboxHandlerSettings {
  PRINT_URL: string
  CHECK_URL: string
  HTTP_VERSION?: '1.0' | '1.1'
  CONFIG: Record<string, iBXRestSaleCashboxConfigSection>
}

/** Параметры sale.cashbox.handler.add. */
export interface iBXRestParamSaleCashboxHandlerAdd {
  CODE: string
  NAME: string
  SORT?: number
  SUPPORTS_FFD105?: iBXRestYesNo
  SETTINGS: iBXRestSaleCashboxHandlerSettings
}

/** Параметры sale.cashbox.handler.delete. */
export interface iBXRestParamSaleCashboxHandlerDelete {
  ID: number
}

/** Результат sale.cashbox.handler.list. */
export type iBXRestSaleCashboxHandlerListResult = {
  CODE: string
  ID: string
  NAME: string
  SETTINGS: Record<string, unknown>
  SORT: string
}[]

/** Параметры sale.cashbox.handler.update. */
export interface iBXRestParamSaleCashboxHandlerUpdate {
  ID: number
  FIELDS: {
    NAME?: string
    SORT?: number
    SUPPORTS_FFD105?: iBXRestYesNo
    SETTINGS?: Partial<iBXRestSaleCashboxHandlerSettings> & { SUPPORTS_FFD105?: iBXRestYesNo }
    [field: string]: unknown
  }
}
