import { Navvy } from '../../../services/navvy'
import type { iBXRestParamImopenlinesMessageSessionStart } from '../../../typification/rest/imopenlines/message/session'
import { $imopenlines, $message, $session, $start } from '../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesMessageSession  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Запускает новую сессию на основании сообщения
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-message-session-start.html
   */
  start(param: iBXRestParamImopenlinesMessageSessionStart) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesMessageSessionStart
    >([$imopenlines, $message, $session, $start], param)
  }
}

