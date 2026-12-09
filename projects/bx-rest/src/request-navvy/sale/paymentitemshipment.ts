import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSalePaymentItemShipmentAdd,
  iBXRestParamSalePaymentItemShipmentList,
  iBXRestParamSalePaymentItemShipmentUpdate,
  iBXRestSalePaymentItemShipmentAddResult,
  iBXRestSalePaymentItemShipmentGetFieldsResult,
  iBXRestSalePaymentItemShipmentListResult
} from '../../typification/rest/sale/paymentitemshipment'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsExact, $list, $paymentItemShipment, $sale, $update } from '../../consts/part-name-methods'

export class BXRestNavvySalePaymentItemShipment  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Привязывает оплату к отгрузке
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment-item-shipment/sale-payment-item-shipment-add.html
   */
  public add(param: iBXRestParamSalePaymentItemShipmentAdd) {
    return this.Navvy.simple<
      iBXRestSalePaymentItemShipmentAddResult,
      iBXRestSalePaymentItemShipmentAddResult,
      iBXRestParamSalePaymentItemShipmentAdd
    >([$sale, $paymentItemShipment, $add], param)
  }
  /**
   * Удаляет привязку оплаты к отгрузке
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment-item-shipment/sale-payment-item-shipment-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $paymentItemShipment, $delete], param)
  }
  /**
   * Возвращает привязку оплаты к отгрузке
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment-item-shipment/sale-payment-item-shipment-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSalePaymentItemShipmentAddResult,
      iBXRestSalePaymentItemShipmentAddResult,
      iBXRestParamSaleGet
    >([$sale, $paymentItemShipment, $get], param)
  }
  /**
   * Возвращает описание полей привязки оплаты к отгрузке
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment-item-shipment/sale-payment-item-shipment-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSalePaymentItemShipmentGetFieldsResult>(
      [$sale, $paymentItemShipment, $getFieldsExact]
    )
  }
  /**
   * Возвращает список привязок оплат к отгрузкам
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment-item-shipment/sale-payment-item-shipment-list.html
   */
  public list(param: iBXRestParamSalePaymentItemShipmentList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSalePaymentItemShipmentListResult,
      iBXRestSalePaymentItemShipmentListResult,
      iBXRestParamSalePaymentItemShipmentList
    >([$sale, $paymentItemShipment, $list], param, 'paymentItemsShipment')
  }
  /**
   * Обновляет привязку оплаты к отгрузке
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment-item-shipment/sale-payment-item-shipment-update.html
   */
  public update(param: iBXRestParamSalePaymentItemShipmentUpdate) {
    return this.Navvy.simple<
      iBXRestSalePaymentItemShipmentAddResult,
      iBXRestSalePaymentItemShipmentAddResult,
      iBXRestParamSalePaymentItemShipmentUpdate
    >([$sale, $paymentItemShipment, $update], param)
  }
}

