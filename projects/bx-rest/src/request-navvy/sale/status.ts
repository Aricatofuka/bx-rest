import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleStatusAdd,
  iBXRestParamSaleStatusDelete,
  iBXRestParamSaleStatusList,
  iBXRestParamSaleStatusUpdate,
  iBXRestSaleStatusAddResult,
  iBXRestSaleStatusGetFieldsResult,
  iBXRestSaleStatusGetResult,
  iBXRestSaleStatusListResult
} from '../../typification/rest/sale/status'
import { $add, $delete, $get, $getFieldsExact, $list, $sale, $status, $update } from '../../consts/part-name-methods'

export class BXRestNavvySaleStatus  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет статус
   * @see https://apidocs.bitrix24.ru/api-reference/sale/status/sale-status-add.html
   */
  public add(param: iBXRestParamSaleStatusAdd) {
    return this.Navvy.simple<
      iBXRestSaleStatusAddResult,
      iBXRestSaleStatusAddResult,
      iBXRestParamSaleStatusAdd
    >([$sale, $status, $add], param)
  }
  /**
   * Удаляет статус
   * @see https://apidocs.bitrix24.ru/api-reference/sale/status/sale-status-delete.html
   */
  public delete(param: iBXRestParamSaleStatusDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleStatusDelete
    >([$sale, $status, $delete], param)
  }
  /**
   * Возвращает статус по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/status/sale-status-get.html
   */
  public get(param: iBXRestParamSaleStatusDelete) {
    return this.Navvy.simple<
      iBXRestSaleStatusGetResult,
      iBXRestSaleStatusGetResult,
      iBXRestParamSaleStatusDelete
    >([$sale, $status, $get], param)
  }
  /**
   * Возвращает описание полей статуса
   * @see https://apidocs.bitrix24.ru/api-reference/sale/status/sale-status-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSaleStatusGetFieldsResult>([$sale, $status, $getFieldsExact])
  }
  /**
   * Возвращает список статусов
   * @see https://apidocs.bitrix24.ru/api-reference/sale/status/sale-status-list.html
   */
  public list(param: iBXRestParamSaleStatusList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSaleStatusListResult,
      iBXRestSaleStatusListResult,
      iBXRestParamSaleStatusList
    >([$sale, $status, $list], param, 'statuses')
  }
  /**
   * Обновляет статус
   * @see https://apidocs.bitrix24.ru/api-reference/sale/status/sale-status-update.html
   */
  public update(param: iBXRestParamSaleStatusUpdate) {
    return this.Navvy.simple<
      iBXRestSaleStatusAddResult,
      iBXRestSaleStatusAddResult,
      iBXRestParamSaleStatusUpdate
    >([$sale, $status, $update], param)
  }
}

