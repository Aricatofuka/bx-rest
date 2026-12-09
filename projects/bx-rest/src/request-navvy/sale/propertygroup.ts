import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSalePropertyGroupAdd,
  iBXRestParamSalePropertyGroupList,
  iBXRestParamSalePropertyGroupUpdate,
  iBXRestSalePropertyGroupAddResult,
  iBXRestSalePropertyGroupGetFieldsResult,
  iBXRestSalePropertyGroupListResult
} from '../../typification/rest/sale/propertygroup'
import type { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsExact, $list, $propertyGroup, $sale, $update } from '../../consts/part-name-methods'

export class BXRestNavvySalePropertyGroup  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет группу свойств заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-group/sale-property-group-add.html
   */
  public add(param: iBXRestParamSalePropertyGroupAdd) {
    return this.Navvy.simple<
      iBXRestSalePropertyGroupAddResult,
      iBXRestSalePropertyGroupAddResult,
      iBXRestParamSalePropertyGroupAdd
    >([$sale, $propertyGroup, $add], param)
  }
  /**
   * Удаляет группу свойств заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-group/sale-property-group-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $propertyGroup, $delete], param)
  }
  /**
   * Возвращает группу свойств заказа по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-group/sale-property-group-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSalePropertyGroupAddResult,
      iBXRestSalePropertyGroupAddResult,
      iBXRestParamSaleGet
    >([$sale, $propertyGroup, $get], param)
  }
  /**
   * Возвращает описание полей группы свойств заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-group/sale-property-group-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSalePropertyGroupGetFieldsResult>([$sale, $propertyGroup, $getFieldsExact])
  }
  /**
   * Возвращает список групп свойств заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-group/sale-property-group-list.html
   */
  public list(param: iBXRestParamSalePropertyGroupList = {}) {
    return this.Navvy.simple<
      iBXRestSalePropertyGroupListResult,
      iBXRestSalePropertyGroupListResult,
      iBXRestParamSalePropertyGroupList
    >([$sale, $propertyGroup, $list], param)
  }
  /**
   * Обновляет группу свойств заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-group/sale-property-group-update.html
   */
  public update(param: iBXRestParamSalePropertyGroupUpdate) {
    return this.Navvy.simple<
      iBXRestSalePropertyGroupAddResult,
      iBXRestSalePropertyGroupAddResult,
      iBXRestParamSalePropertyGroupUpdate
    >([$sale, $propertyGroup, $update], param)
  }
}

