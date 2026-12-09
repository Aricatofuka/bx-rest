import { Navvy } from '../../../../services/navvy'
import type { iBXRestParamImopenlinesCrmChatUserAdd } from '../../../../typification/rest/imopenlines/crm/chat/user'
import { $add, $chat, $crm, $delete, $imopenlines, $user } from '../../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesCrmChatUser  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет пользователя в существующий CRM-чат
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/chats/imopenlines-crm-chat-user-add.html
   */
  add(param: iBXRestParamImopenlinesCrmChatUserAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamImopenlinesCrmChatUserAdd
    >([$imopenlines, $crm, $chat, $user, $add], param)
  }

  /**
   * Удаляет пользователя из CRM-чата
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/chats/imopenlines-crm-chat-user-delete.html
   */
  delete(param: iBXRestParamImopenlinesCrmChatUserAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamImopenlinesCrmChatUserAdd
    >([$imopenlines, $crm, $chat, $user, $delete], param)
  }
}

