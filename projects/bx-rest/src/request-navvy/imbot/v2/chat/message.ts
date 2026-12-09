import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestImbotV2ChatMessageDeleteResult,
  iBXRestImbotV2ChatMessageGetContextResult,
  iBXRestImbotV2ChatMessageGetResult,
  iBXRestImbotV2ChatMessageReadResult,
  iBXRestImbotV2ChatMessageSendResult,
  iBXRestParamImbotV2ChatMessageDelete,
  iBXRestParamImbotV2ChatMessageGet,
  iBXRestParamImbotV2ChatMessageGetContext,
  iBXRestParamImbotV2ChatMessageRead,
  iBXRestParamImbotV2ChatMessageSend,
  iBXRestParamImbotV2ChatMessageUpdate
} from '../../../../typification/rest/imbot/v2/chat/message'
import { $Chat, $delete, $get, $getContext, $imbot, $message, $read, $send, $update, $v2 } from '../../../../consts/part-name-methods'
import { BXRestNavvyImBotV2ChatMessageReaction } from './message/reaction'

export class BXRestNavvyImBotV2ChatMessage  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Реакции на сообщения (`imbot.v2.Chat.message.reaction.*`).
   */
  public readonly reaction = new BXRestNavvyImBotV2ChatMessageReaction()

  /**
   * Удаляет сообщение бота
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/messages/chat-message-delete.html
   */
  delete(param: iBXRestParamImbotV2ChatMessageDelete) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatMessageDeleteResult,
      iBXRestImbotV2ChatMessageDeleteResult,
      iBXRestParamImbotV2ChatMessageDelete
    >([$imbot, $v2, $Chat, $message, $delete], param)
  }

  /**
   * Возвращает сообщение по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/messages/chat-message-get.html
   */
  get(param: iBXRestParamImbotV2ChatMessageGet) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatMessageGetResult,
      iBXRestImbotV2ChatMessageGetResult,
      iBXRestParamImbotV2ChatMessageGet
    >([$imbot, $v2, $Chat, $message, $get], param)
  }

  /**
   * Возвращает окно сообщений вокруг указанного
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/messages/chat-message-get-context.html
   */
  getContext(param: iBXRestParamImbotV2ChatMessageGetContext) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatMessageGetContextResult,
      iBXRestImbotV2ChatMessageGetContextResult,
      iBXRestParamImbotV2ChatMessageGetContext
    >([$imbot, $v2, $Chat, $message, $getContext], param)
  }

  /**
   * Отмечает сообщения как прочитанные
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/messages/chat-message-read.html
   */
  read(param: iBXRestParamImbotV2ChatMessageRead) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatMessageReadResult,
      iBXRestImbotV2ChatMessageReadResult,
      iBXRestParamImbotV2ChatMessageRead
    >([$imbot, $v2, $Chat, $message, $read], param)
  }

  /**
   * Отправляет сообщение в чат
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/messages/chat-message-send.html
   */
  send(param: iBXRestParamImbotV2ChatMessageSend) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatMessageSendResult,
      iBXRestImbotV2ChatMessageSendResult,
      iBXRestParamImbotV2ChatMessageSend
    >([$imbot, $v2, $Chat, $message, $send], param)
  }

  /**
   * Обновляет сообщение бота
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/messages/chat-message-update.html
   */
  update(param: iBXRestParamImbotV2ChatMessageUpdate) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatMessageDeleteResult,
      iBXRestImbotV2ChatMessageDeleteResult,
      iBXRestParamImbotV2ChatMessageUpdate
    >([$imbot, $v2, $Chat, $message, $update], param)
  }
}

