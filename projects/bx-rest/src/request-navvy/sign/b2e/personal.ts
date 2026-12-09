import { Navvy } from '../../../services/navvy'
import type {
  iBXRestParamSignB2ePersonalTail,
  iBXRestSignB2ePersonalTailResult
} from '../../../typification/rest/sign/b2e/personal'
import { $b2e, $personal, $sign, $tail } from '../../../consts/part-name-methods'

export class BXRestNavvySignB2EPersonal  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список подписанных документов пользователя
   * @see https://apidocs.bitrix24.ru/api-reference/sign/sign-b2e-personal-tail.html
   */
  public tail(param: iBXRestParamSignB2ePersonalTail = {}) {
    return this.Navvy.simple<
      iBXRestSignB2ePersonalTailResult,
      iBXRestSignB2ePersonalTailResult,
      iBXRestParamSignB2ePersonalTail
    >([$sign, $b2e, $personal, $tail], param)
  }
}

