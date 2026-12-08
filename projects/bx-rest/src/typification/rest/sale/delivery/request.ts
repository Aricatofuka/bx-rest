/** Параметры sale.delivery.request.delete. */
export interface iBXRestParamSaleDeliveryRequestDelete {
  DELIVERY_ID: number
  REQUEST_ID: string
}

/** Параметры sale.delivery.request.sendMessage. */
export interface iBXRestParamSaleDeliveryRequestSendMessage {
  DELIVERY_ID: number
  REQUEST_ID: string
  ADDRESSEE: string
  MESSAGE: {
    SUBJECT: string
    BODY: string
    STATUS?: {
      MESSAGE: string
      SEMANTIC: string
    }
    MONEY_VALUES?: {
      '#MONEY#'?: number
      [field: string]: unknown
    }
  }
}

/** Параметры sale.delivery.request.update. */
export interface iBXRestParamSaleDeliveryRequestUpdate {
  DELIVERY_ID: number
  REQUEST_ID: string
  FINALIZE?: string
  STATUS?: {
    TEXT: string
    SEMANTIC: string
  }
  PROPERTIES?: {
    NAME: string
    VALUE: string
    TAGS?: string[]
  }[]
  OVERWRITE_PROPERTIES?: string
}
