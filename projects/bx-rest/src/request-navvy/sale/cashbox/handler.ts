import { Navvy } from '../../../services/navvy'
import type {
  iBXRestParamSaleCashboxHandlerAdd,
  iBXRestParamSaleCashboxHandlerDelete,
  iBXRestParamSaleCashboxHandlerUpdate,
  iBXRestSaleCashboxHandlerListResult
} from '../../../typification/rest/sale/cashbox/handler'
import type { iBXRestPagination } from '../../../typification/rest/base/api-pagination-bx'
import { $add, $cashbox, $delete, $handler, $list, $sale, $update } from '../../../consts/part-name-methods'

export class BXRestNavvySaleCashboxHandler  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Регистрирует обработчик кассы
   * @see https://apidocs.bitrix24.ru/api-reference/sale/cashbox/sale-cashbox-handler-add.html
   */
  public add(param: iBXRestParamSaleCashboxHandlerAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamSaleCashboxHandlerAdd
    >([$sale, $cashbox, $handler, $add], param)
  }
  /**
   * Удаляет обработчик кассы
   * @see https://apidocs.bitrix24.ru/api-reference/sale/cashbox/sale-cashbox-handler-delete.html
   */
  public delete(param: iBXRestParamSaleCashboxHandlerDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleCashboxHandlerDelete
    >([$sale, $cashbox, $handler, $delete], param)
  }
  /**
   * Возвращает список обработчиков касс
   * @see https://apidocs.bitrix24.ru/api-reference/sale/cashbox/sale-cashbox-handler-list.html
   */
  public list(param: iBXRestPagination = {}) {
    return this.Navvy.simple<
      iBXRestSaleCashboxHandlerListResult,
      iBXRestSaleCashboxHandlerListResult,
      iBXRestPagination
    >([$sale, $cashbox, $handler, $list], param)
  }
  /**
   * Обновляет обработчик кассы
   * @see https://apidocs.bitrix24.ru/api-reference/sale/cashbox/sale-cashbox-handler-update.html
   */
  public update(param: iBXRestParamSaleCashboxHandlerUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleCashboxHandlerUpdate
    >([$sale, $cashbox, $handler, $update], param)
  }
}

