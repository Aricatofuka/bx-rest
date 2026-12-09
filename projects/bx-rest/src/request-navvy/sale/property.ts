import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSalePropertyAdd,
  iBXRestParamSalePropertyGetFieldsByType,
  iBXRestParamSalePropertyList,
  iBXRestParamSalePropertyUpdate,
  iBXRestSalePropertyAddResult,
  iBXRestSalePropertyGetFieldsByTypeResult,
  iBXRestSalePropertyGetResult,
  iBXRestSalePropertyListResult
} from '../../typification/rest/sale/property'
import type { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsByType, $list, $property, $sale, $update } from '../../consts/part-name-methods'

export class BXRestNavvySaleProperty  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет свойство заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property/sale-property-add.html
   */
  public add(param: iBXRestParamSalePropertyAdd) {
    return this.Navvy.simple<
      iBXRestSalePropertyAddResult,
      iBXRestSalePropertyAddResult,
      iBXRestParamSalePropertyAdd
    >([$sale, $property, $add], param)
  }
  /**
   * Удаляет свойство заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property/sale-property-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $property, $delete], param)
  }
  /**
   * Возвращает свойство заказа по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property/sale-property-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSalePropertyGetResult,
      iBXRestSalePropertyGetResult,
      iBXRestParamSaleGet
    >([$sale, $property, $get], param)
  }
  /**
   * Возвращает описание полей свойства заказа для указанного типа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property/sale-property-get-fields-by-type.html
   */
  public getFieldsByType(param: iBXRestParamSalePropertyGetFieldsByType) {
    return this.Navvy.simple<
      iBXRestSalePropertyGetFieldsByTypeResult,
      iBXRestSalePropertyGetFieldsByTypeResult,
      iBXRestParamSalePropertyGetFieldsByType
    >([$sale, $property, $getFieldsByType], param)
  }
  /**
   * Возвращает список свойств заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property/sale-property-list.html
   */
  public list(param: iBXRestParamSalePropertyList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSalePropertyListResult,
      iBXRestSalePropertyListResult,
      iBXRestParamSalePropertyList
    >([$sale, $property, $list], param, 'properties')
  }
  /**
   * Обновляет свойство заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property/sale-property-update.html
   */
  public update(param: iBXRestParamSalePropertyUpdate) {
    return this.Navvy.simple<
      iBXRestSalePropertyAddResult,
      iBXRestSalePropertyAddResult,
      iBXRestParamSalePropertyUpdate
    >([$sale, $property, $update], param)
  }
}

