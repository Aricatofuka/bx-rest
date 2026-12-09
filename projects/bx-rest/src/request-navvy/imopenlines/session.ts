import { Navvy } from '../../services/navvy'
import type {
  iBXRestImopenlinesSessionOpenResult,
  iBXRestParamImopenlinesSessionIntercept,
  iBXRestParamImopenlinesSessionOpen
} from '../../typification/rest/imopenlines/session'
import { $imopenlines, $intercept, $join, $open, $session, $start } from '../../consts/part-name-methods'
import { BXRestNavvyImOpenLinesSessionHead } from './session/head'
import { BXRestNavvyImOpenLinesSessionHistory } from './session/history'
import { BXRestNavvyImOpenLinesSessionMode } from './session/mode'

export class BXRestNavvyImOpenLinesSession  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Оценка сессии руководителем (`imopenlines.session.head.*`).
   */
  public readonly head = new BXRestNavvyImOpenLinesSessionHead()
  /**
   * История сессии (`imopenlines.session.history.*`).
   */
  public readonly history = new BXRestNavvyImOpenLinesSessionHistory()
  /**
   * Режимы диалога (`imopenlines.session.mode.*`).
   */
  public readonly mode = new BXRestNavvyImOpenLinesSessionMode()

  /**
   * Переводит диалог на текущего оператора
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-session-intercept.html
   */
  intercept(param: iBXRestParamImopenlinesSessionIntercept) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesSessionIntercept
    >([$imopenlines, $session, $intercept], param)
  }

  /**
   * Присоединяет оператора к диалогу
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-session-join.html
   */
  join(param: iBXRestParamImopenlinesSessionIntercept) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesSessionIntercept
    >([$imopenlines, $session, $join], param)
  }

  /**
   * Возвращает идентификатор чата по коду пользователя
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-session-open.html
   */
  open(param: iBXRestParamImopenlinesSessionOpen) {
    return this.Navvy.simple<
      iBXRestImopenlinesSessionOpenResult,
      iBXRestImopenlinesSessionOpenResult,
      iBXRestParamImopenlinesSessionOpen
    >([$imopenlines, $session, $open], param)
  }

  /**
   * Запускает новую сессию в чате
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-session-start.html
   */
  start(param: iBXRestParamImopenlinesSessionIntercept) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesSessionIntercept
    >([$imopenlines, $session, $start], param)
  }
}

