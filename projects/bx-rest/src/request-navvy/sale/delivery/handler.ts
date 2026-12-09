import { Navvy } from '../../../services/navvy'
import type {
  iBXRestParamSaleDeliveryHandlerAdd,
  iBXRestParamSaleDeliveryHandlerDelete,
  iBXRestParamSaleDeliveryHandlerList,
  iBXRestParamSaleDeliveryHandlerUpdate,
  iBXRestSaleDeliveryHandlerListResult
} from '../../../typification/rest/sale/delivery/handler'
import { $add, $delete, $delivery, $handler, $list, $sale, $update } from '../../../consts/part-name-methods'

export class BXRestNavvySaleDeliveryHandler  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Регистрирует обработчик службы доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/handler/sale-delivery-handler-add.html
   */
  public add(param: iBXRestParamSaleDeliveryHandlerAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamSaleDeliveryHandlerAdd
    >([$sale, $delivery, $handler, $add], param)
  }
  /**
   * Удаляет обработчик службы доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/handler/sale-delivery-handler-delete.html
   */
  public delete(param: iBXRestParamSaleDeliveryHandlerDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleDeliveryHandlerDelete
    >([$sale, $delivery, $handler, $delete], param)
  }
  /**
   * Возвращает список обработчиков служб доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/handler/sale-delivery-handler-list.html
   */
  public list(param: iBXRestParamSaleDeliveryHandlerList = {}) {
    return this.Navvy.simple<
      iBXRestSaleDeliveryHandlerListResult,
      iBXRestSaleDeliveryHandlerListResult,
      iBXRestParamSaleDeliveryHandlerList
    >([$sale, $delivery, $handler, $list], param)
  }
  /**
   * Обновляет обработчик службы доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/handler/sale-delivery-handler-update.html
   */
  public update(param: iBXRestParamSaleDeliveryHandlerUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleDeliveryHandlerUpdate
    >([$sale, $delivery, $handler, $update], param)
  }
}

