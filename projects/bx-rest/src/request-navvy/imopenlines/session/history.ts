import { Navvy } from '../../../services/navvy'
import type {
  iBXRestImopenlinesSessionHistoryGetResult,
  iBXRestParamImopenlinesSessionHistoryGet
} from '../../../typification/rest/imopenlines/session/history'
import { $get, $history, $imopenlines, $session } from '../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesSessionHistory  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает историю сообщений и данные сессии
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-session-history-get.html
   */
  get(param: iBXRestParamImopenlinesSessionHistoryGet) {
    return this.Navvy.simple<
      iBXRestImopenlinesSessionHistoryGetResult,
      iBXRestImopenlinesSessionHistoryGetResult,
      iBXRestParamImopenlinesSessionHistoryGet
    >([$imopenlines, $session, $history, $get], param)
  }
}

