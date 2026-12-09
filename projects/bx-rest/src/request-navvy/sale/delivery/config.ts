import { Navvy } from '../../../services/navvy'
import type {
  iBXRestParamSaleDeliveryConfigUpdate,
  iBXRestSaleDeliveryConfigGetResult
} from '../../../typification/rest/sale/delivery/config'
import { iBXRestParamSaleDeliveryConfigGet } from '../../../typification/rest/sale'
import { $config, $delivery, $get, $sale, $update } from '../../../consts/part-name-methods'

export class BXRestNavvySaleDeliveryConfig  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает настройки службы доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/delivery/sale-delivery-config-get.html
   */
  public get(param: iBXRestParamSaleDeliveryConfigGet) {
    return this.Navvy.simple<
      iBXRestSaleDeliveryConfigGetResult,
      iBXRestSaleDeliveryConfigGetResult,
      iBXRestParamSaleDeliveryConfigGet
    >([$sale, $delivery, $config, $get], param)
  }
  /**
   * Обновляет настройки службы доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/delivery/sale-delivery-config-update.html
   */
  public update(param: iBXRestParamSaleDeliveryConfigUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleDeliveryConfigUpdate
    >([$sale, $delivery, $config, $update], param)
  }
}
