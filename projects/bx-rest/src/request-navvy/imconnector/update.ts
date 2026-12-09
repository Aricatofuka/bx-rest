import { Navvy } from '../../services/navvy'
import type {
  iBXRestImconnectorUpdateMessagesResult,
  iBXRestParamImconnectorUpdateMessages
} from '../../typification/rest/imconnector/update'
import { $imconnector, $messages, $update } from '../../consts/part-name-methods'

export class BXRestNavvyImConnectorUpdate  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Изменяет отправленные сообщения
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/imconnector/imconnector-update-messages.html
   */
  messages(param: iBXRestParamImconnectorUpdateMessages) {
    return this.Navvy.simple<
      iBXRestImconnectorUpdateMessagesResult,
      iBXRestImconnectorUpdateMessagesResult,
      iBXRestParamImconnectorUpdateMessages
    >([$imconnector, $update, $messages], param)
  }
}

