import { Navvy } from '../../../services/navvy'
import type {
  iBXRestParamImopenlinesBotSessionFinish,
  iBXRestParamImopenlinesBotSessionOperator,
  iBXRestParamImopenlinesBotSessionTransfer
} from '../../../typification/rest/imopenlines/bot/session'
import { $bot, $finish, $imopenlines, $operator, $session, $transfer } from '../../../consts/part-name-methods'
import { BXRestNavvyImOpenLinesBotSessionMessage } from './session/message'

export class BXRestNavvyImOpenLinesBotSession  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Автоматические сообщения чат-бота (`imopenlines.bot.session.message.*`).
   */
  public readonly message = new BXRestNavvyImOpenLinesBotSessionMessage()

  /**
   * Завершает диалог от имени чат-бота
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/chat-bots/imopenlines-bot-session-finish.html
   */
  finish(param: iBXRestParamImopenlinesBotSessionFinish) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesBotSessionFinish
    >([$imopenlines, $bot, $session, $finish], param)
  }

  /**
   * Переключает диалог на свободного оператора
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/chat-bots/imopenlines-bot-session-operator.html
   */
  operator(param: iBXRestParamImopenlinesBotSessionOperator) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesBotSessionOperator
    >([$imopenlines, $bot, $session, $operator], param)
  }

  /**
   * Переводит диалог на оператора или в очередь
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/chat-bots/imopenlines-bot-session-transfer.html
   */
  transfer(param: iBXRestParamImopenlinesBotSessionTransfer) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesBotSessionTransfer
    >([$imopenlines, $bot, $session, $transfer], param)
  }
}

