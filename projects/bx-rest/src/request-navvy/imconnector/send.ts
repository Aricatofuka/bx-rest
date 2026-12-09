import { Navvy } from '../../services/navvy'
import type {
  iBXRestImconnectorSendMessagesResult,
  iBXRestParamImconnectorSendMessages
} from '../../typification/rest/imconnector/send'
import { $imconnector, $messages, $send } from '../../consts/part-name-methods'
import { BXRestNavvyImConnectorSendStatus } from './send/status'

export class BXRestNavvyImConnectorSend  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Статус доставки и прочтения сообщений (`imconnector.send.status.*`).
   */
  public readonly status = new BXRestNavvyImConnectorSendStatus()

  /**
   * Отправляет сообщения в Битрикс24
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/imconnector/imconnector-send-messages.html
   */
  messages(param: iBXRestParamImconnectorSendMessages) {
    return this.Navvy.simple<
      iBXRestImconnectorSendMessagesResult,
      iBXRestImconnectorSendMessagesResult,
      iBXRestParamImconnectorSendMessages
    >([$imconnector, $send, $messages], param)
  }
}

