import { Navvy } from '../../../../../services/navvy'
import type {
  iBXRestImbotV2ChatMessageReactionAddResult,
  iBXRestParamImbotV2ChatMessageReactionAdd,
  iBXRestParamImbotV2ChatMessageReactionDelete
} from '../../../../../typification/rest/imbot/v2/chat/message/reaction'
import { $Chat, $add, $delete, $imbot, $message, $reaction, $v2 } from '../../../../../consts/part-name-methods'

export class BXRestNavvyImBotV2ChatMessageReaction  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет реакцию на сообщение
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/messages/chat-message-reaction-add.html
   */
  add(param: iBXRestParamImbotV2ChatMessageReactionAdd) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatMessageReactionAddResult,
      iBXRestImbotV2ChatMessageReactionAddResult,
      iBXRestParamImbotV2ChatMessageReactionAdd
    >([$imbot, $v2, $Chat, $message, $reaction, $add], param)
  }

  /**
   * Удаляет реакцию с сообщения
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/messages/chat-message-reaction-delete.html
   */
  delete(param: iBXRestParamImbotV2ChatMessageReactionDelete) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatMessageReactionAddResult,
      iBXRestImbotV2ChatMessageReactionAddResult,
      iBXRestParamImbotV2ChatMessageReactionDelete
    >([$imbot, $v2, $Chat, $message, $reaction, $delete], param)
  }
}

