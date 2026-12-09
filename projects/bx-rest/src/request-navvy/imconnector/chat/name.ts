import { Navvy } from '../../../services/navvy'
import type {
  iBXRestImconnectorChatNameSetResult,
  iBXRestParamImconnectorChatNameSet
} from '../../../typification/rest/imconnector/chat/name'
import { $chat, $imconnector, $name, $set } from '../../../consts/part-name-methods'

export class BXRestNavvyImConnectorChatName  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Устанавливает новое имя чата коннектора
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/imconnector/imconnector-chat-name-set.html
   */
  set(param: iBXRestParamImconnectorChatNameSet) {
    return this.Navvy.simple<
      iBXRestImconnectorChatNameSetResult,
      iBXRestImconnectorChatNameSetResult,
      iBXRestParamImconnectorChatNameSet
    >([$imconnector, $chat, $name, $set], param)
  }
}

