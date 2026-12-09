import { Navvy } from '../../../services/navvy'
import type {
  iBXRestImopenlinesCrmChatGetResult,
  iBXRestParamImopenlinesCrmChatGet,
  iBXRestParamImopenlinesCrmChatGetLastId
} from '../../../typification/rest/imopenlines/crm/chat'
import { $chat, $crm, $get, $getLastId, $imopenlines } from '../../../consts/part-name-methods'
import { BXRestNavvyImOpenLinesCrmChatUser } from './chat/user'

export class BXRestNavvyImOpenLinesCrmChat  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Участники CRM-чата (`imopenlines.crm.chat.user.*`).
   */
  public readonly user = new BXRestNavvyImOpenLinesCrmChatUser()

  /**
   * Возвращает чат по объекту CRM
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/chats/imopenlines-crm-chat-get.html
   */
  get(param: iBXRestParamImopenlinesCrmChatGet) {
    return this.Navvy.simple<
      iBXRestImopenlinesCrmChatGetResult,
      iBXRestImopenlinesCrmChatGetResult,
      iBXRestParamImopenlinesCrmChatGet
    >([$imopenlines, $crm, $chat, $get], param)
  }

  /**
   * Возвращает идентификатор последнего CRM-чата
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/chats/imopenlines-crm-chat-get-last-id.html
   */
  getLastId(param: iBXRestParamImopenlinesCrmChatGetLastId) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamImopenlinesCrmChatGetLastId
    >([$imopenlines, $crm, $chat, $getLastId], param)
  }
}

