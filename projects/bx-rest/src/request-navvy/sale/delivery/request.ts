import { Navvy } from '../../../services/navvy'
import type {
  iBXRestParamSaleDeliveryRequestDelete,
  iBXRestParamSaleDeliveryRequestSendMessage,
  iBXRestParamSaleDeliveryRequestUpdate
} from '../../../typification/rest/sale/delivery/request'
import { $delete, $delivery, $request, $sale, $sendMessage, $update } from '../../../consts/part-name-methods'

export class BXRestNavvySaleDeliveryRequest  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Удаляет запрос на расчёт доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/delivery-request/sale-delivery-request-delete.html
   */
  public delete(param: iBXRestParamSaleDeliveryRequestDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleDeliveryRequestDelete
    >([$sale, $delivery, $request, $delete], param)
  }
  /**
   * Отправляет сообщение по запросу на доставку
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/delivery-request/sale-delivery-request-send-message.html
   */
  public sendMessage(param: iBXRestParamSaleDeliveryRequestSendMessage) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleDeliveryRequestSendMessage
    >([$sale, $delivery, $request, $sendMessage], param)
  }
  /**
   * Обновляет запрос на расчёт доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/delivery-request/sale-delivery-request-update.html
   */
  public update(param: iBXRestParamSaleDeliveryRequestUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleDeliveryRequestUpdate
    >([$sale, $delivery, $request, $update], param)
  }
}

