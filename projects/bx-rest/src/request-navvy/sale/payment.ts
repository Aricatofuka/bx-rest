import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSalePaymentAdd,
  iBXRestParamSalePaymentList,
  iBXRestParamSalePaymentUpdate,
  iBXRestSalePaymentAddResult,
  iBXRestSalePaymentGetFieldsResult,
  iBXRestSalePaymentGetResult,
  iBXRestSalePaymentListResult
} from '../../typification/rest/sale/payment'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsExact, $list, $payment, $sale, $update } from '../../consts/part-name-methods'

export class BXRestNavvySalePayment  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет оплату
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment/sale-payment-add.html
   */
  public add(param: iBXRestParamSalePaymentAdd) {
    return this.Navvy.simple<
      iBXRestSalePaymentAddResult,
      iBXRestSalePaymentAddResult,
      iBXRestParamSalePaymentAdd
    >([$sale, $payment, $add], param)
  }
  /**
   * Удаляет оплату
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment/sale-payment-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $payment, $delete], param)
  }
  /**
   * Возвращает оплату по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment/sale-payment-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSalePaymentGetResult,
      iBXRestSalePaymentGetResult,
      iBXRestParamSaleGet
    >([$sale, $payment, $get], param)
  }
  /**
   * Возвращает описание полей оплаты
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment/sale-payment-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSalePaymentGetFieldsResult>([$sale, $payment, $getFieldsExact])
  }
  /**
   * Возвращает список оплат
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment/sale-payment-list.html
   */
  public list(param: iBXRestParamSalePaymentList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSalePaymentListResult,
      iBXRestSalePaymentListResult,
      iBXRestParamSalePaymentList
    >([$sale, $payment, $list], param, 'payments')
  }
  /**
   * Обновляет оплату
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment/sale-payment-update.html
   */
  public update(param: iBXRestParamSalePaymentUpdate) {
    return this.Navvy.simple<
      iBXRestSalePaymentAddResult,
      iBXRestSalePaymentAddResult,
      iBXRestParamSalePaymentUpdate
    >([$sale, $payment, $update], param)
  }
}

