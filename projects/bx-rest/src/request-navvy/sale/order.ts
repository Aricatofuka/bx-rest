import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleOrderAdd,
  iBXRestParamSaleOrderList,
  iBXRestParamSaleOrderUpdate,
  iBXRestSaleOrderAddResult,
  iBXRestSaleOrderGetFieldsResult,
  iBXRestSaleOrderGetResult,
  iBXRestSaleOrderListResult,
  iBXRestSaleOrderUpdateResult
} from '../../typification/rest/sale/order'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsExact, $list, $order, $sale, $update } from '../../consts/part-name-methods'

export class BXRestNavvySaleOrder  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет заказ
   * @see https://apidocs.bitrix24.ru/api-reference/sale/order/sale-order-add.html
   */
  public add(param: iBXRestParamSaleOrderAdd) {
    return this.Navvy.simple<
      iBXRestSaleOrderAddResult,
      iBXRestSaleOrderAddResult,
      iBXRestParamSaleOrderAdd
    >([$sale, $order, $add], param)
  }
  /**
   * Удаляет заказ
   * @see https://apidocs.bitrix24.ru/api-reference/sale/order/sale-order-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $order, $delete], param)
  }
  /**
   * Возвращает заказ по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/order/sale-order-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSaleOrderGetResult,
      iBXRestSaleOrderGetResult,
      iBXRestParamSaleGet
    >([$sale, $order, $get], param)
  }
  /**
   * Возвращает описание полей заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/order/sale-order-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSaleOrderGetFieldsResult>([$sale, $order, $getFieldsExact])
  }
  /**
   * Возвращает список заказов
   * @see https://apidocs.bitrix24.ru/api-reference/sale/order/sale-order-list.html
   */
  public list(param: iBXRestParamSaleOrderList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSaleOrderListResult,
      iBXRestSaleOrderListResult,
      iBXRestParamSaleOrderList
    >([$sale, $order, $list], param, 'orders')
  }
  /**
   * Обновляет заказ
   * @see https://apidocs.bitrix24.ru/api-reference/sale/order/sale-order-update.html
   */
  public update(param: iBXRestParamSaleOrderUpdate) {
    return this.Navvy.simple<
      iBXRestSaleOrderUpdateResult,
      iBXRestSaleOrderUpdateResult,
      iBXRestParamSaleOrderUpdate
    >([$sale, $order, $update], param)
  }
}

