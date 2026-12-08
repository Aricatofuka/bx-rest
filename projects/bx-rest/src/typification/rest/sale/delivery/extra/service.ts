export interface iBXRestSaleDeliveryExtraServiceOption {
  TITLE: string
  CODE: string
  PRICE?: number
}

/** Параметры sale.delivery.extra.service.add. */
export type iBXRestParamSaleDeliveryExtraServiceAdd = {
  DELIVERY_ID: number
  NAME: string
  ACTIVE?: string
  CODE?: string
  SORT?: number
  DESCRIPTION?: string
} & (
  | { TYPE: 'enum'; ITEMS: iBXRestSaleDeliveryExtraServiceOption[] }
  | { TYPE: 'checkbox' | 'quantity'; PRICE?: number }
)

/** Параметры sale.delivery.extra.service.delete. */
export interface iBXRestParamSaleDeliveryExtraServiceDelete {
  ID: number
}

/** Результат sale.delivery.extra.service.get. */
export type iBXRestSaleDeliveryExtraServiceGetResult = {
  ACTIVE: string
  CODE: string
  DESCRIPTION: string
  ID: string
  ITEMS?: {
    CODE: string | null
    PRICE: string
    TITLE: string
  }[]
  NAME: string
  PRICE?: number
  SORT: string
  TYPE: string
}[]

/** Параметры sale.delivery.extra.service.update. */
export interface iBXRestParamSaleDeliveryExtraServiceUpdate {
  ID: number
  NAME?: string
  ACTIVE?: string
  CODE?: string
  SORT?: number
  DESCRIPTION?: string
  PRICE?: number
  ITEMS?: iBXRestSaleDeliveryExtraServiceOption[]
  TYPE?: 'enum' | 'checkbox' | 'quantity'
}
