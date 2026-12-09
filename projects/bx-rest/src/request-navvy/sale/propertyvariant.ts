import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSalePropertyVariantAdd,
  iBXRestParamSalePropertyVariantList,
  iBXRestParamSalePropertyVariantUpdate,
  iBXRestSalePropertyVariantAddResult,
  iBXRestSalePropertyVariantGetFieldsResult,
  iBXRestSalePropertyVariantListResult
} from '../../typification/rest/sale/propertyvariant'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsExact, $list, $propertyVariant, $sale, $update } from '../../consts/part-name-methods'

export class BXRestNavvySalePropertyVariant  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет значение списочного свойства заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-variant/sale-property-variant-add.html
   */
  public add(param: iBXRestParamSalePropertyVariantAdd) {
    return this.Navvy.simple<
      iBXRestSalePropertyVariantAddResult,
      iBXRestSalePropertyVariantAddResult,
      iBXRestParamSalePropertyVariantAdd
    >([$sale, $propertyVariant, $add], param)
  }
  /**
   * Удаляет значение списочного свойства заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-variant/sale-property-variant-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $propertyVariant, $delete], param)
  }
  /**
   * Возвращает значение списочного свойства заказа по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-variant/sale-property-variant-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSalePropertyVariantAddResult,
      iBXRestSalePropertyVariantAddResult,
      iBXRestParamSaleGet
    >([$sale, $propertyVariant, $get], param)
  }
  /**
   * Возвращает описание полей значения списочного свойства заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-variant/sale-property-variant-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSalePropertyVariantGetFieldsResult>([$sale, $propertyVariant, $getFieldsExact])
  }
  /**
   * Возвращает список значений списочного свойства заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-variant/sale-property-variant-list.html
   */
  public list(param: iBXRestParamSalePropertyVariantList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSalePropertyVariantListResult,
      iBXRestSalePropertyVariantListResult,
      iBXRestParamSalePropertyVariantList
    >([$sale, $propertyVariant, $list], param, 'propertyVariants')
  }
  /**
   * Обновляет значение списочного свойства заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-variant/sale-property-variant-update.html
   */
  public update(param: iBXRestParamSalePropertyVariantUpdate) {
    return this.Navvy.simple<
      iBXRestSalePropertyVariantAddResult,
      iBXRestSalePropertyVariantAddResult,
      iBXRestParamSalePropertyVariantUpdate
    >([$sale, $propertyVariant, $update], param)
  }
}
