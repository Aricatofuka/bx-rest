import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestImbotV2ChatUserAddResult,
  iBXRestImbotV2ChatUserListResult,
  iBXRestParamImbotV2ChatUserAdd,
  iBXRestParamImbotV2ChatUserDelete,
  iBXRestParamImbotV2ChatUserList
} from '../../../../typification/rest/imbot/v2/chat/user'
import { $Chat, $add, $delete, $imbot, $list, $user, $v2 } from '../../../../consts/part-name-methods'

export class BXRestNavvyImBotV2ChatUser  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет участников в чат
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/chats/chat-user-add.html
   */
  add(param: iBXRestParamImbotV2ChatUserAdd) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatUserAddResult,
      iBXRestImbotV2ChatUserAddResult,
      iBXRestParamImbotV2ChatUserAdd
    >([$imbot, $v2, $Chat, $user, $add], param)
  }

  /**
   * Удаляет участника из чата
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/chats/chat-user-delete.html
   */
  delete(param: iBXRestParamImbotV2ChatUserDelete) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatUserAddResult,
      iBXRestImbotV2ChatUserAddResult,
      iBXRestParamImbotV2ChatUserDelete
    >([$imbot, $v2, $Chat, $user, $delete], param)
  }

  /**
   * Возвращает список участников чата
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/chats/chat-user-list.html
   */
  list(param: iBXRestParamImbotV2ChatUserList) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatUserListResult,
      iBXRestImbotV2ChatUserListResult,
      iBXRestParamImbotV2ChatUserList
    >([$imbot, $v2, $Chat, $user, $list], param)
  }
}

