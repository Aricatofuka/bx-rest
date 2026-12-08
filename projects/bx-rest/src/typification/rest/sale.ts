/** Parameters for `sale.delivery.config.get`. */
export interface iBXRestParamSaleDeliveryConfigGet {
  ID: number
}

/** Parameters for `sale.delivery.extra.service.get`. */
export interface iBXRestParamSaleDeliveryExtraServiceGet {
  DELIVERY_ID: number
}

/** Parameters for `sale.paysystem.settings.get`. */
export interface iBXRestParamSalePaySystemSettingsGet {
  ID: number
  PERSON_TYPE_ID: number
}

/** Parameters for `sale.paysystem.settings.payment.get`. */
export interface iBXRestParamSalePaySystemSettingsPaymentGet {
  PAYMENT_ID: number
  PAY_SYSTEM_ID: number
}

/** Parameters for catalog entities returned by `get` methods. */
export interface iBXRestParamSaleGet {
  id: number
}

export type * from './sale/basketitem'
export type * from './sale/basketproperties'
export type * from './sale/businessvaluepersondomain'
export type * from './sale/cashbox'
export type * from './sale/cashbox/check'
export type * from './sale/cashbox/handler'
export type * from './sale/delivery'
export type * from './sale/delivery/config'
export type * from './sale/delivery/extra/service'
export type * from './sale/delivery/handler'
export type * from './sale/delivery/request'
export type * from './sale/order'
export type * from './sale/payment'
export type * from './sale/paymentitembasket'
export type * from './sale/paymentitemshipment'
export type * from './sale/paysystem'
export type * from './sale/paysystem/handler'
export type * from './sale/paysystem/pay'
export type * from './sale/paysystem/settings'
export type * from './sale/paysystem/settings/payment'
export type * from './sale/persontype'
export type * from './sale/property'
export type * from './sale/propertygroup'
export type * from './sale/propertyrelation'
export type * from './sale/propertyvalue'
export type * from './sale/propertyvariant'
export type * from './sale/shipment'
export type * from './sale/shipmentitem'
export type * from './sale/shipmentproperty'
export type * from './sale/shipmentpropertyvalue'
export type * from './sale/status'
export type * from './sale/statuslang'
export type * from './sale/tradebinding'
export type * from './sale/tradeplatform'
