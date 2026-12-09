import { Navvy } from '../../services/navvy'
import type {
  iBXRestImconnectorDeleteMessagesResult,
  iBXRestParamImconnectorDeleteMessages
} from '../../typification/rest/imconnector/delete'
import { $delete, $imconnector, $messages } from '../../consts/part-name-methods'

export class BXRestNavvyImConnectorDelete  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Удаляет отправленные сообщения
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/imconnector/imconnector-delete-messages.html
   */
  messages(param: iBXRestParamImconnectorDeleteMessages) {
    return this.Navvy.simple<
      iBXRestImconnectorDeleteMessagesResult,
      iBXRestImconnectorDeleteMessagesResult,
      iBXRestParamImconnectorDeleteMessages
    >([$imconnector, $delete, $messages], param)
  }
}

