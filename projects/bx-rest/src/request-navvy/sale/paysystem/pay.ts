import { Navvy } from '../../../services/navvy'
import type { iBXRestParamSalePaysystemPayPayment } from '../../../typification/rest/sale/paysystem/pay'
import { $pay, $payment, $paysystem, $sale } from '../../../consts/part-name-methods'

export class BXRestNavvySalePaySystemPay  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Выполняет оплату через платёжную систему
   * @see https://apidocs.bitrix24.ru/api-reference/pay-system/sale-pay-system-pay-payment.html
   */
  public payment(param: iBXRestParamSalePaysystemPayPayment) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSalePaysystemPayPayment
    >([$sale, $paysystem, $pay, $payment], param)
  }
}

