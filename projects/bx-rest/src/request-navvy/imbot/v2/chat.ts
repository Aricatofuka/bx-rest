import { Navvy } from '../../../services/navvy'
import type {
  iBXRestImbotV2ChatAddResult,
  iBXRestImbotV2ChatLeaveResult,
  iBXRestParamImbotV2ChatAdd,
  iBXRestParamImbotV2ChatLeave,
  iBXRestParamImbotV2ChatSetOwner,
  iBXRestParamImbotV2ChatUpdate
} from '../../../typification/rest/imbot/v2/chat'
import { iBXRestParamImBotChatGet } from '../../../typification/rest/imbot'
import { $Chat, $add, $get, $imbot, $leave, $setOwner, $update, $v2 } from '../../../consts/part-name-methods'
import { BXRestNavvyImBotV2ChatInputAction } from './chat/inputaction'
import { BXRestNavvyImBotV2ChatManager } from './chat/manager'
import { BXRestNavvyImBotV2ChatMessage } from './chat/message'
import { BXRestNavvyImBotV2ChatTextField } from './chat/textfield'
import { BXRestNavvyImBotV2ChatUser } from './chat/user'

export class BXRestNavvyImBotV2Chat  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Индикатор действия бота (`imbot.v2.Chat.inputAction.*`).
   */
  public readonly inputAction = new BXRestNavvyImBotV2ChatInputAction()
  /**
   * Менеджеры чата (`imbot.v2.Chat.manager.*`).
   */
  public readonly manager = new BXRestNavvyImBotV2ChatManager()
  /**
   * Сообщения бота в чате (`imbot.v2.Chat.message.*`).
   */
  public readonly message = new BXRestNavvyImBotV2ChatMessage()
  /**
   * Поле ввода текста в чате (`imbot.v2.Chat.textField.*`).
   */
  public readonly textField = new BXRestNavvyImBotV2ChatTextField()
  /**
   * Участники чата (`imbot.v2.Chat.user.*`).
   */
  public readonly user = new BXRestNavvyImBotV2ChatUser()

  /**
   * Создаёт групповой чат
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/chats/chat-add.html
   */
  add(param: iBXRestParamImbotV2ChatAdd) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatAddResult,
      iBXRestImbotV2ChatAddResult,
      iBXRestParamImbotV2ChatAdd
    >([$imbot, $v2, $Chat, $add], param)
  }

  /**
   * Возвращает информацию о чате
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/chats/chat-get.html
   */
  get(param: iBXRestParamImBotChatGet) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatAddResult,
      iBXRestImbotV2ChatAddResult,
      iBXRestParamImBotChatGet
    >([$imbot, $v2, $Chat, $get], param)
  }

  /**
   * Выводит бота из чата
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/chats/chat-leave.html
   */
  leave(param: iBXRestParamImbotV2ChatLeave) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatLeaveResult,
      iBXRestImbotV2ChatLeaveResult,
      iBXRestParamImbotV2ChatLeave
    >([$imbot, $v2, $Chat, $leave], param)
  }

  /**
   * Назначает нового владельца чата
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/chats/chat-set-owner.html
   */
  setOwner(param: iBXRestParamImbotV2ChatSetOwner) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatLeaveResult,
      iBXRestImbotV2ChatLeaveResult,
      iBXRestParamImbotV2ChatSetOwner
    >([$imbot, $v2, $Chat, $setOwner], param)
  }

  /**
   * Обновляет свойства чата
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/chats/chat-update.html
   */
  update(param: iBXRestParamImbotV2ChatUpdate) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatLeaveResult,
      iBXRestImbotV2ChatLeaveResult,
      iBXRestParamImbotV2ChatUpdate
    >([$imbot, $v2, $Chat, $update], param)
  }
}
