import { Navvy } from '../../../services/navvy'
import type {
  iBXRestParamSignB2eMysafeTail,
  iBXRestSignB2eMysafeTailResult
} from '../../../typification/rest/sign/b2e/mysafe'
import { $b2e, $mysafe, $sign, $tail } from '../../../consts/part-name-methods'

export class BXRestNavvySignB2EMySafe  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список подписанных документов в сейфе компании
   * @see https://apidocs.bitrix24.ru/api-reference/sign/sign-b2e-mysafe-tail.html
   */
  public tail(param: iBXRestParamSignB2eMysafeTail = {}) {
    return this.Navvy.simple<
      iBXRestSignB2eMysafeTailResult,
      iBXRestSignB2eMysafeTailResult,
      iBXRestParamSignB2eMysafeTail
    >([$sign, $b2e, $mysafe, $tail], param)
  }
}

