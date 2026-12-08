/** Результат sale.delivery.config.get. */
export type iBXRestSaleDeliveryConfigGetResult = {
  CODE: string
  VALUE: string
}[]

/** Параметры sale.delivery.config.update. */
export interface iBXRestParamSaleDeliveryConfigUpdate {
  ID: number
  CONFIG?: {
    CODE: string
    VALUE: string | number
  }[]
}
