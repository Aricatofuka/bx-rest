import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogProductPropertyEnumAddResult,
  iBXRestCatalogProductPropertyEnumGetFieldsResult,
  iBXRestCatalogProductPropertyEnumListResult,
  iBXRestParamCatalogProductPropertyEnumAdd,
  iBXRestParamCatalogProductPropertyEnumList,
  iBXRestParamCatalogProductPropertyEnumUpdate
} from '../../typification/rest/catalog/productpropertyenum'
import type { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $get, $getFieldsExact, $list, $productPropertyEnum, $update } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogProductPropertyEnum  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет значение списочного свойства товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-enum/catalog-product-property-enum-add.html
   */
  public add(param: iBXRestParamCatalogProductPropertyEnumAdd) {
    return this.Navvy.simple<
      iBXRestCatalogProductPropertyEnumAddResult,
      iBXRestCatalogProductPropertyEnumAddResult,
      iBXRestParamCatalogProductPropertyEnumAdd
    >([$catalog, $productPropertyEnum, $add], param)
  }
  /**
   * Удаляет значение списочного свойства товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-enum/catalog-product-property-enum-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $productPropertyEnum, $delete], param)
  }
  /**
   * Возвращает значение списочного свойства по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-enum/catalog-product-property-enum-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogProductPropertyEnumAddResult,
      iBXRestCatalogProductPropertyEnumAddResult,
      iBXRestParamCatalogGet
    >([$catalog, $productPropertyEnum, $get], param)
  }
  /**
   * Возвращает описание полей значения списочного свойства
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-enum/catalog-product-property-enum-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogProductPropertyEnumGetFieldsResult>(
      [$catalog, $productPropertyEnum, $getFieldsExact]
    )
  }
  /**
   * Возвращает список значений списочного свойства
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-enum/catalog-product-property-enum-list.html
   */
  public list(param: iBXRestParamCatalogProductPropertyEnumList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogProductPropertyEnumListResult,
      iBXRestCatalogProductPropertyEnumListResult,
      iBXRestParamCatalogProductPropertyEnumList
    >([$catalog, $productPropertyEnum, $list], param, 'productPropertyEnums')
  }
  /**
   * Обновляет значение списочного свойства товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-enum/catalog-product-property-enum-update.html
   */
  public update(param: iBXRestParamCatalogProductPropertyEnumUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogProductPropertyEnumAddResult,
      iBXRestCatalogProductPropertyEnumAddResult,
      iBXRestParamCatalogProductPropertyEnumUpdate
    >([$catalog, $productPropertyEnum, $update], param)
  }
}

