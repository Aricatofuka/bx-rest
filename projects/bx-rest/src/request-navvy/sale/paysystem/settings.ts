import { Navvy } from '../../../services/navvy'
import type {
  iBXRestParamSalePaysystemSettingsUpdate,
  iBXRestSalePaysystemSettingsGetResult
} from '../../../typification/rest/sale/paysystem/settings'
import { iBXRestParamSalePaySystemSettingsGet } from '../../../typification/rest/sale'
import { $get, $paysystem, $sale, $settings, $update } from '../../../consts/part-name-methods'
import { BXRestNavvySalePaySystemSettingsPayment } from './settings/payment'

export class BXRestNavvySalePaySystemSettings  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Настройки оплаты платёжной системы (`sale.paysystem.settings.payment.*`).
   */
  public readonly payment = new BXRestNavvySalePaySystemSettingsPayment()
  /**
   * Возвращает настройки платёжной системы
   * @see https://apidocs.bitrix24.ru/api-reference/pay-system/sale-pay-system-settings-get.html
   */
  public get(param: iBXRestParamSalePaySystemSettingsGet) {
    return this.Navvy.simple<
      iBXRestSalePaysystemSettingsGetResult,
      iBXRestSalePaysystemSettingsGetResult,
      iBXRestParamSalePaySystemSettingsGet
    >([$sale, $paysystem, $settings, $get], param)
  }
  /**
   * Обновляет настройки платёжной системы
   * @see https://apidocs.bitrix24.ru/api-reference/pay-system/sale-pay-system-settings-update.html
   */
  public update(param: iBXRestParamSalePaysystemSettingsUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSalePaysystemSettingsUpdate
    >([$sale, $paysystem, $settings, $update], param)
  }
}
