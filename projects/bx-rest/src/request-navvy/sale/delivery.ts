import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleDeliveryAdd,
  iBXRestParamSaleDeliveryDelete,
  iBXRestParamSaleDeliveryGetList,
  iBXRestParamSaleDeliveryUpdate,
  iBXRestSaleDeliveryAddResult,
  iBXRestSaleDeliveryGetListResult
} from '../../typification/rest/sale/delivery'
import { $add, $delete, $delivery, $getList, $sale, $update } from '../../consts/part-name-methods'
import { BXRestNavvySaleDeliveryConfig } from './delivery/config'
import { BXRestNavvySaleDeliveryExtra } from './delivery/extra'
import { BXRestNavvySaleDeliveryHandler } from './delivery/handler'
import { BXRestNavvySaleDeliveryRequest } from './delivery/request'

export class BXRestNavvySaleDelivery  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Настройки службы доставки (`sale.delivery.config.*`).
   */
  public readonly config = new BXRestNavvySaleDeliveryConfig()
  /**
   * Дополнительные услуги службы доставки (`sale.delivery.extra.*`).
   */
  public readonly extra = new BXRestNavvySaleDeliveryExtra()
  /**
   * Обработчики служб доставки (`sale.delivery.handler.*`).
   */
  public readonly handler = new BXRestNavvySaleDeliveryHandler()
  /**
   * Запросы на расчёт доставки (`sale.delivery.request.*`).
   */
  public readonly request = new BXRestNavvySaleDeliveryRequest()
  /**
   * Добавляет службу доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/delivery/sale-delivery-add.html
   */
  public add(param: iBXRestParamSaleDeliveryAdd) {
    return this.Navvy.simple<
      iBXRestSaleDeliveryAddResult,
      iBXRestSaleDeliveryAddResult,
      iBXRestParamSaleDeliveryAdd
    >([$sale, $delivery, $add], param)
  }
  /**
   * Удаляет службу доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/delivery/sale-delivery-delete.html
   */
  public delete(param: iBXRestParamSaleDeliveryDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleDeliveryDelete
    >([$sale, $delivery, $delete], param)
  }
  /**
   * Возвращает список служб доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/delivery/sale-delivery-get-list.html
   */
  public getList(param: iBXRestParamSaleDeliveryGetList = {}) {
    return this.Navvy.simple<
      iBXRestSaleDeliveryGetListResult,
      iBXRestSaleDeliveryGetListResult,
      iBXRestParamSaleDeliveryGetList
    >([$sale, $delivery, $getList], param)
  }
  /**
   * Обновляет службу доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/delivery/sale-delivery-update.html
   */
  public update(param: iBXRestParamSaleDeliveryUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleDeliveryUpdate
    >([$sale, $delivery, $update], param)
  }
}

