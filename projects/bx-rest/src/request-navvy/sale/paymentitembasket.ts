import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSalePaymentItemBasketAdd,
  iBXRestParamSalePaymentItemBasketList,
  iBXRestParamSalePaymentItemBasketUpdate,
  iBXRestSalePaymentItemBasketAddResult,
  iBXRestSalePaymentItemBasketGetFieldsResult,
  iBXRestSalePaymentItemBasketListResult
} from '../../typification/rest/sale/paymentitembasket'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsExact, $list, $paymentItemBasket, $sale, $update } from '../../consts/part-name-methods'

export class BXRestNavvySalePaymentItemBasket  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Привязывает элемент корзины к оплате
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment-item-basket/sale-payment-item-basket-add.html
   */
  public add(param: iBXRestParamSalePaymentItemBasketAdd) {
    return this.Navvy.simple<
      iBXRestSalePaymentItemBasketAddResult,
      iBXRestSalePaymentItemBasketAddResult,
      iBXRestParamSalePaymentItemBasketAdd
    >([$sale, $paymentItemBasket, $add], param)
  }
  /**
   * Удаляет привязку элемента корзины к оплате
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment-item-basket/sale-payment-item-basket-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $paymentItemBasket, $delete], param)
  }
  /**
   * Возвращает привязку элемента корзины к оплате
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment-item-basket/sale-payment-item-basket-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSalePaymentItemBasketAddResult,
      iBXRestSalePaymentItemBasketAddResult,
      iBXRestParamSaleGet
    >([$sale, $paymentItemBasket, $get], param)
  }
  /**
   * Возвращает описание полей привязки элемента корзины к оплате
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment-item-basket/sale-payment-item-basket-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSalePaymentItemBasketGetFieldsResult>([$sale, $paymentItemBasket, $getFieldsExact])
  }
  /**
   * Возвращает список привязок элементов корзины к оплатам
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment-item-basket/sale-payment-item-basket-list.html
   */
  public list(param: iBXRestParamSalePaymentItemBasketList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSalePaymentItemBasketListResult,
      iBXRestSalePaymentItemBasketListResult,
      iBXRestParamSalePaymentItemBasketList
    >([$sale, $paymentItemBasket, $list], param, 'paymentItemsBasket')
  }
  /**
   * Обновляет привязку элемента корзины к оплате
   * @see https://apidocs.bitrix24.ru/api-reference/sale/payment-item-basket/sale-payment-item-basket-update.html
   */
  public update(param: iBXRestParamSalePaymentItemBasketUpdate) {
    return this.Navvy.simple<
      iBXRestSalePaymentItemBasketAddResult,
      iBXRestSalePaymentItemBasketAddResult,
      iBXRestParamSalePaymentItemBasketUpdate
    >([$sale, $paymentItemBasket, $update], param)
  }
}

