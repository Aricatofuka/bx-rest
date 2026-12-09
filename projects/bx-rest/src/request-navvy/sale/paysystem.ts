import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSalePaysystemAdd,
  iBXRestParamSalePaysystemDelete,
  iBXRestParamSalePaysystemList,
  iBXRestParamSalePaysystemUpdate,
  iBXRestSalePaysystemListResult
} from '../../typification/rest/sale/paysystem'
import { $add, $delete, $list, $paysystem, $sale, $update } from '../../consts/part-name-methods'
import { BXRestNavvySalePaySystemHandler } from './paysystem/handler'
import { BXRestNavvySalePaySystemPay } from './paysystem/pay'
import { BXRestNavvySalePaySystemSettings } from './paysystem/settings'

export class BXRestNavvySalePaySystem  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Обработчики платёжных систем (`sale.paysystem.handler.*`).
   */
  public readonly handler = new BXRestNavvySalePaySystemHandler()
  /**
   * Оплата через платёжную систему (`sale.paysystem.pay.*`).
   */
  public readonly pay = new BXRestNavvySalePaySystemPay()
  /**
   * Настройки платёжной системы (`sale.paysystem.settings.*`).
   */
  public readonly settings = new BXRestNavvySalePaySystemSettings()
  /**
   * Добавляет платёжную систему
   * @see https://apidocs.bitrix24.ru/api-reference/pay-system/sale-pay-system-add.html
   */
  public add(param: iBXRestParamSalePaysystemAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamSalePaysystemAdd
    >([$sale, $paysystem, $add], param)
  }
  /**
   * Удаляет платёжную систему
   * @see https://apidocs.bitrix24.ru/api-reference/pay-system/sale-pay-system-delete.html
   */
  public delete(param: iBXRestParamSalePaysystemDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSalePaysystemDelete
    >([$sale, $paysystem, $delete], param)
  }
  /**
   * Возвращает список платёжных систем
   * @see https://apidocs.bitrix24.ru/api-reference/pay-system/sale-pay-system-list.html
   */
  public list(param: iBXRestParamSalePaysystemList = {}) {
    return this.Navvy.simple<
      iBXRestSalePaysystemListResult,
      iBXRestSalePaysystemListResult,
      iBXRestParamSalePaysystemList
    >([$sale, $paysystem, $list], param)
  }
  /**
   * Обновляет платёжную систему
   * @see https://apidocs.bitrix24.ru/api-reference/pay-system/sale-pay-system-update.html
   */
  public update(param: iBXRestParamSalePaysystemUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSalePaysystemUpdate
    >([$sale, $paysystem, $update], param)
  }
}

