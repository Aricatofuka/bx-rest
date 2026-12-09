import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSalePropertyValueList,
  iBXRestParamSalePropertyValueModify,
  iBXRestSalePropertyValueGetFieldsResult,
  iBXRestSalePropertyValueGetResult,
  iBXRestSalePropertyValueListResult,
  iBXRestSalePropertyValueModifyResult
} from '../../typification/rest/sale/propertyvalue'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $delete, $get, $getFieldsExact, $list, $modify, $propertyValue, $sale } from '../../consts/part-name-methods'

export class BXRestNavvySalePropertyValue  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Удаляет значение свойства заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-value/sale-property-value-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $propertyValue, $delete], param)
  }
  /**
   * Возвращает значение свойства заказа по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-value/sale-property-value-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSalePropertyValueGetResult,
      iBXRestSalePropertyValueGetResult,
      iBXRestParamSaleGet
    >([$sale, $propertyValue, $get], param)
  }
  /**
   * Возвращает описание полей значения свойства заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-value/sale-property-value-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSalePropertyValueGetFieldsResult>([$sale, $propertyValue, $getFieldsExact])
  }
  /**
   * Возвращает список значений свойств заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-value/sale-property-value-list.html
   */
  public list(param: iBXRestParamSalePropertyValueList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSalePropertyValueListResult,
      iBXRestSalePropertyValueListResult,
      iBXRestParamSalePropertyValueList
    >([$sale, $propertyValue, $list], param, 'propertyValues')
  }
  /**
   * Устанавливает или изменяет значение свойства заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-value/sale-property-value-modify.html
   */
  public modify(param: iBXRestParamSalePropertyValueModify) {
    return this.Navvy.simple<
      iBXRestSalePropertyValueModifyResult,
      iBXRestSalePropertyValueModifyResult,
      iBXRestParamSalePropertyValueModify
    >([$sale, $propertyValue, $modify], param)
  }
}

