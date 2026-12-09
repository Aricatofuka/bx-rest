import { Navvy } from '../../../../services/navvy'
import type { iBXRestParamImopenlinesBotSessionMessageSend } from '../../../../typification/rest/imopenlines/bot/session/message'
import { $bot, $imopenlines, $message, $send, $session } from '../../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesBotSessionMessage  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Отправляет автоматическое сообщение в диалог
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/chat-bots/imopenlines-bot-session-message-send.html
   */
  send(param: iBXRestParamImopenlinesBotSessionMessageSend) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesBotSessionMessageSend
    >([$imopenlines, $bot, $session, $message, $send], param)
  }
}

