import { Navvy } from '../../../services/navvy'
import type { iBXRestParamImopenlinesSessionHeadVote } from '../../../typification/rest/imopenlines/session/head'
import { $head, $imopenlines, $session, $vote } from '../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesSessionHead  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Сохраняет оценку руководителя по завершённой сессии
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-session-head-vote.html
   */
  vote(param: iBXRestParamImopenlinesSessionHeadVote) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesSessionHeadVote
    >([$imopenlines, $session, $head, $vote], param)
  }
}

