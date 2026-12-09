import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamImopenlinesOperatorAnswer,
  iBXRestParamImopenlinesOperatorTransfer
} from '../../typification/rest/imopenlines/operator'
import { $answer, $finish, $imopenlines, $operator, $skip, $spam, $transfer } from '../../consts/part-name-methods'
import { BXRestNavvyImOpenLinesOperatorAnother } from './operator/another'

export class BXRestNavvyImOpenLinesOperator  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Завершение диалога другого оператора (`imopenlines.operator.another.*`).
   */
  public readonly another = new BXRestNavvyImOpenLinesOperatorAnother()

  /**
   * Передаёт диалог текущему оператору
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/operators/imopenlines-operator-answer.html
   */
  answer(param: iBXRestParamImopenlinesOperatorAnswer) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesOperatorAnswer
    >([$imopenlines, $operator, $answer], param)
  }

  /**
   * Завершает диалог от имени текущего оператора
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/operators/imopenlines-operator-finish.html
   */
  finish(param: iBXRestParamImopenlinesOperatorAnswer) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesOperatorAnswer
    >([$imopenlines, $operator, $finish], param)
  }

  /**
   * Передаёт диалог следующему оператору в очереди
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/operators/imopenlines-operator-skip.html
   */
  skip(param: iBXRestParamImopenlinesOperatorAnswer) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesOperatorAnswer
    >([$imopenlines, $operator, $skip], param)
  }

  /**
   * Отмечает диалог как спам
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/operators/imopenlines-operator-spam.html
   */
  spam(param: iBXRestParamImopenlinesOperatorAnswer) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesOperatorAnswer
    >([$imopenlines, $operator, $spam], param)
  }

  /**
   * Передаёт диалог другому оператору или в другую линию
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/operators/imopenlines-operator-transfer.html
   */
  transfer(param: iBXRestParamImopenlinesOperatorTransfer) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesOperatorTransfer
    >([$imopenlines, $operator, $transfer], param)
  }
}

