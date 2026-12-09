import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleTradePlatformList,
  iBXRestSaleTradePlatformGetFieldsResult,
  iBXRestSaleTradePlatformListResult
} from '../../typification/rest/sale/tradeplatform'
import { $getFieldsExact, $list, $sale, $tradePlatform } from '../../consts/part-name-methods'

export class BXRestNavvySaleTradePlatform  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает описание полей источника заказов
   * @see https://apidocs.bitrix24.ru/api-reference/sale/trade-platform/sale-trade-platform-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSaleTradePlatformGetFieldsResult>([$sale, $tradePlatform, $getFieldsExact])
  }
  /**
   * Возвращает список источников заказов
   * @see https://apidocs.bitrix24.ru/api-reference/sale/trade-platform/sale-trade-platform-list.html
   */
  public list(param: iBXRestParamSaleTradePlatformList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSaleTradePlatformListResult,
      iBXRestSaleTradePlatformListResult,
      iBXRestParamSaleTradePlatformList
    >([$sale, $tradePlatform, $list], param, 'tradePlatforms')
  }
}

