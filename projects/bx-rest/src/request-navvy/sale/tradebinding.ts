import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleTradeBindingList,
  iBXRestSaleTradeBindingGetFieldsResult,
  iBXRestSaleTradeBindingListResult
} from '../../typification/rest/sale/tradebinding'
import { $getFieldsExact, $list, $sale, $tradeBinding } from '../../consts/part-name-methods'

export class BXRestNavvySaleTradeBinding  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает описание полей привязки источника заказов
   * @see https://apidocs.bitrix24.ru/api-reference/sale/trade-binding/sale-trade-binding-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSaleTradeBindingGetFieldsResult>([$sale, $tradeBinding, $getFieldsExact])
  }
  /**
   * Возвращает список привязок источников заказов
   * @see https://apidocs.bitrix24.ru/api-reference/sale/trade-binding/sale-trade-binding-list.html
   */
  public list(param: iBXRestParamSaleTradeBindingList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSaleTradeBindingListResult,
      iBXRestSaleTradeBindingListResult,
      iBXRestParamSaleTradeBindingList
    >([$sale, $tradeBinding, $list], param, 'tradeBindings')
  }
}

