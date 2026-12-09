import { Navvy } from '../services/navvy'
import type {
  iBXRestParamUserfieldtypeAdd,
  iBXRestParamUserfieldtypeDelete,
  iBXRestParamUserfieldtypeUpdate,
  iBXRestUserfieldtypeListResult
} from '../typification/rest/userfieldtype'
import type { iBXRestPagination } from '../typification/rest/base/api-pagination-bx'
import { $add, $delete, $list, $update, $userfieldtype } from '../consts/part-name-methods'

export class BXRestNavvyUserFieldType {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Регистрирует новый тип пользовательских полей
   * @see https://apidocs.bitrix24.ru/api-reference/widgets/user-field/userfieldtype-add.html
   */
  public add(param: iBXRestParamUserfieldtypeAdd) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamUserfieldtypeAdd
    >([$userfieldtype, $add], param)
  }
  /**
   * Удаляет зарегистрированный приложением тип пользовательских полей
   * @see https://apidocs.bitrix24.ru/api-reference/widgets/user-field/userfieldtype-delete.html
   */
  public delete(param: iBXRestParamUserfieldtypeDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamUserfieldtypeDelete
    >([$userfieldtype, $delete], param)
  }
  /**
   * Возвращает список типов пользовательских полей, зарегистрированных приложением
   * @see https://apidocs.bitrix24.ru/api-reference/widgets/user-field/userfieldtype-list.html
   */
  public list(param: iBXRestPagination = {}) {
    return this.Navvy.pagNav<
      iBXRestUserfieldtypeListResult,
      iBXRestUserfieldtypeListResult,
      iBXRestPagination
    >([$userfieldtype, $list], param)
  }
  /**
   * Изменяет настройки зарегистрированного приложением типа пользовательских полей
   * @see https://apidocs.bitrix24.ru/api-reference/widgets/user-field/userfieldtype-update.html
   */
  public update(param: iBXRestParamUserfieldtypeUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamUserfieldtypeUpdate
    >([$userfieldtype, $update], param)
  }
}
