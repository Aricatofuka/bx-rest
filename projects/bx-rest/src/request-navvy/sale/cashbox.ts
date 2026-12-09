import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleCashboxAdd,
  iBXRestParamSaleCashboxDelete,
  iBXRestParamSaleCashboxList,
  iBXRestParamSaleCashboxUpdate,
  iBXRestSaleCashboxListResult
} from '../../typification/rest/sale/cashbox'
import { $add, $cashbox, $delete, $list, $sale, $update } from '../../consts/part-name-methods'
import { BXRestNavvySaleCashboxCheck } from './cashbox/check'
import { BXRestNavvySaleCashboxHandler } from './cashbox/handler'

export class BXRestNavvySaleCashbox  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Чеки касс (`sale.cashbox.check.*`).
   */
  public readonly check = new BXRestNavvySaleCashboxCheck()
  /**
   * Обработчики касс (`sale.cashbox.handler.*`).
   */
  public readonly handler = new BXRestNavvySaleCashboxHandler()
  /**
   * Добавляет кассу
   * @see https://apidocs.bitrix24.ru/api-reference/sale/cashbox/sale-cashbox-add.html
   */
  public add(param: iBXRestParamSaleCashboxAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamSaleCashboxAdd
    >([$sale, $cashbox, $add], param)
  }
  /**
   * Удаляет кассу
   * @see https://apidocs.bitrix24.ru/api-reference/sale/cashbox/sale-cashbox-delete.html
   */
  public delete(param: iBXRestParamSaleCashboxDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleCashboxDelete
    >([$sale, $cashbox, $delete], param)
  }
  /**
   * Возвращает список касс
   * @see https://apidocs.bitrix24.ru/api-reference/sale/cashbox/sale-cashbox-list.html
   */
  public list(param: iBXRestParamSaleCashboxList = {}) {
    return this.Navvy.simple<
      iBXRestSaleCashboxListResult,
      iBXRestSaleCashboxListResult,
      iBXRestParamSaleCashboxList
    >([$sale, $cashbox, $list], param)
  }
  /**
   * Обновляет кассу
   * @see https://apidocs.bitrix24.ru/api-reference/sale/cashbox/sale-cashbox-update.html
   */
  public update(param: iBXRestParamSaleCashboxUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleCashboxUpdate
    >([$sale, $cashbox, $update], param)
  }
}

