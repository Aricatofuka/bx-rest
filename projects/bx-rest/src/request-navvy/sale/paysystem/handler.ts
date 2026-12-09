import { Navvy } from '../../../services/navvy'
import type {
  iBXRestParamSalePaysystemHandlerAdd,
  iBXRestParamSalePaysystemHandlerDelete,
  iBXRestParamSalePaysystemHandlerUpdate,
  iBXRestSalePaysystemHandlerListResult
} from '../../../typification/rest/sale/paysystem/handler'
import type { iBXRestPagination } from '../../../typification/rest/base/api-pagination-bx'
import { $add, $delete, $handler, $list, $paysystem, $sale, $update } from '../../../consts/part-name-methods'

export class BXRestNavvySalePaySystemHandler  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Регистрирует обработчик платёжной системы
   * @see https://apidocs.bitrix24.ru/api-reference/pay-system/sale-pay-system-handler-add.html
   */
  public add(param: iBXRestParamSalePaysystemHandlerAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamSalePaysystemHandlerAdd
    >([$sale, $paysystem, $handler, $add], param)
  }
  /**
   * Удаляет обработчик платёжной системы
   * @see https://apidocs.bitrix24.ru/api-reference/pay-system/sale-pay-system-handler-delete.html
   */
  public delete(param: iBXRestParamSalePaysystemHandlerDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSalePaysystemHandlerDelete
    >([$sale, $paysystem, $handler, $delete], param)
  }
  /**
   * Возвращает список обработчиков платёжных систем
   * @see https://apidocs.bitrix24.ru/api-reference/pay-system/sale-pay-system-handler-list.html
   */
  public list(param: iBXRestPagination = {}) {
    return this.Navvy.simple<
      iBXRestSalePaysystemHandlerListResult,
      iBXRestSalePaysystemHandlerListResult,
      iBXRestPagination
    >([$sale, $paysystem, $handler, $list], param)
  }
  /**
   * Обновляет обработчик платёжной системы
   * @see https://apidocs.bitrix24.ru/api-reference/pay-system/sale-pay-system-handler-update.html
   */
  public update(param: iBXRestParamSalePaysystemHandlerUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSalePaysystemHandlerUpdate
    >([$sale, $paysystem, $handler, $update], param)
  }
}

