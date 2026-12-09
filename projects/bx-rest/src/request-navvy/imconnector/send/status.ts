import { Navvy } from '../../../services/navvy'
import type {
  iBXRestImconnectorSendStatusDeliveryResult,
  iBXRestParamImconnectorSendStatusDelivery,
  iBXRestParamImconnectorSendStatusReading
} from '../../../typification/rest/imconnector/send/status'
import { $delivery, $imconnector, $reading, $send, $status } from '../../../consts/part-name-methods'

export class BXRestNavvyImConnectorSendStatus  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Обновляет статус сообщения на «доставлено»
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/imconnector/imconnector-send-status-delivery.html
   */
  delivery(param: iBXRestParamImconnectorSendStatusDelivery) {
    return this.Navvy.simple<
      iBXRestImconnectorSendStatusDeliveryResult,
      iBXRestImconnectorSendStatusDeliveryResult,
      iBXRestParamImconnectorSendStatusDelivery
    >([$imconnector, $send, $status, $delivery], param)
  }

  /**
   * Обновляет статус сообщения на «прочитано»
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/imconnector/imconnector-send-status-reading.html
   */
  reading(param: iBXRestParamImconnectorSendStatusReading) {
    return this.Navvy.simple<
      iBXRestImconnectorSendStatusDeliveryResult,
      iBXRestImconnectorSendStatusDeliveryResult,
      iBXRestParamImconnectorSendStatusReading
    >([$imconnector, $send, $status, $reading], param)
  }
}

