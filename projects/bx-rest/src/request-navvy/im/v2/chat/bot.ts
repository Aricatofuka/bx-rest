import { Navvy } from '../../../../services/navvy'
import type { iBXRestParamImV2ChatBotSendContext } from '../../../../typification/rest/im/v2/chat/bot'
import { $Bot, $Chat, $im, $sendContext, $v2 } from '../../../../consts/part-name-methods'

export class BXRestNavvyImV2ChatBot  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Отправляет боту контекст сообщений чата
   * Документация описывает передачу контекста. Структура успешного ответа в справке не описана.
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/bot-context.html#js-api
   */
  sendContext(param: iBXRestParamImV2ChatBotSendContext) {
    return this.Navvy.simple<
      unknown,
      unknown,
      iBXRestParamImV2ChatBotSendContext
    >([$im, $v2, $Chat, $Bot, $sendContext], param)
  }
}

