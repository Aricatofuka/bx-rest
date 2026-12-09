import { Navvy } from '../../../services/navvy'
import type { iBXRestParamSaleCashboxCheckApply } from '../../../typification/rest/sale/cashbox/check'
import { $apply, $cashbox, $check, $sale } from '../../../consts/part-name-methods'

export class BXRestNavvySaleCashboxCheck  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Формирует чек для кассы
   * @see https://apidocs.bitrix24.ru/api-reference/sale/cashbox/sale-cashbox-check-apply.html
   */
  public apply(param: iBXRestParamSaleCashboxCheckApply) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleCashboxCheckApply
    >([$sale, $cashbox, $check, $apply], param)
  }
}

