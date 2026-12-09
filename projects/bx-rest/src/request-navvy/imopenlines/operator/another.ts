import { Navvy } from '../../../services/navvy'
import type { iBXRestParamImopenlinesOperatorAnotherFinish } from '../../../typification/rest/imopenlines/operator/another'
import { $another, $finish, $imopenlines, $operator } from '../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesOperatorAnother  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Завершает диалог другого оператора
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/operators/imopenlines-operator-another-finish.html
   */
  finish(param: iBXRestParamImopenlinesOperatorAnotherFinish) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesOperatorAnotherFinish
    >([$imopenlines, $operator, $another, $finish], param)
  }
}

