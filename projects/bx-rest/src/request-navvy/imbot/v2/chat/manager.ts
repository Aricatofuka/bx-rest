import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestImbotV2ChatManagerAddResult,
  iBXRestParamImbotV2ChatManagerAdd
} from '../../../../typification/rest/imbot/v2/chat/manager'
import { $Chat, $add, $delete, $imbot, $manager, $v2 } from '../../../../consts/part-name-methods'

export class BXRestNavvyImBotV2ChatManager  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет менеджеров чата
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/chats/chat-manager-add.html
   */
  add(param: iBXRestParamImbotV2ChatManagerAdd) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatManagerAddResult,
      iBXRestImbotV2ChatManagerAddResult,
      iBXRestParamImbotV2ChatManagerAdd
    >([$imbot, $v2, $Chat, $manager, $add], param)
  }

  /**
   * Удаляет менеджеров чата
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/chats/chat-manager-delete.html
   */
  delete(param: iBXRestParamImbotV2ChatManagerAdd) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatManagerAddResult,
      iBXRestImbotV2ChatManagerAddResult,
      iBXRestParamImbotV2ChatManagerAdd
    >([$imbot, $v2, $Chat, $manager, $delete], param)
  }
}

