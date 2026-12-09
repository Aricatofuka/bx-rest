import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogProductPropertyAddResult,
  iBXRestCatalogProductPropertyGetFieldsResult,
  iBXRestCatalogProductPropertyGetResult,
  iBXRestCatalogProductPropertyListResult,
  iBXRestCatalogProductPropertyUpdateResult,
  iBXRestParamCatalogProductPropertyAdd,
  iBXRestParamCatalogProductPropertyList,
  iBXRestParamCatalogProductPropertyUpdate
} from '../../typification/rest/catalog/productproperty'
import type { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $get, $getFieldsExact, $list, $productProperty, $update } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogProductProperty  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет свойство товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property/catalog-product-property-add.html
   */
  public add(param: iBXRestParamCatalogProductPropertyAdd) {
    return this.Navvy.simple<
      iBXRestCatalogProductPropertyAddResult,
      iBXRestCatalogProductPropertyAddResult,
      iBXRestParamCatalogProductPropertyAdd
    >([$catalog, $productProperty, $add], param)
  }
  /**
   * Удаляет свойство товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property/catalog-product-property-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $productProperty, $delete], param)
  }
  /**
   * Возвращает свойство товара по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property/catalog-product-property-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogProductPropertyGetResult,
      iBXRestCatalogProductPropertyGetResult,
      iBXRestParamCatalogGet
    >([$catalog, $productProperty, $get], param)
  }
  /**
   * Возвращает описание полей свойства товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property/catalog-product-property-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogProductPropertyGetFieldsResult>(
      [$catalog, $productProperty, $getFieldsExact]
    )
  }
  /**
   * Возвращает список свойств товаров
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property/catalog-product-property-list.html
   */
  public list(param: iBXRestParamCatalogProductPropertyList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogProductPropertyListResult,
      iBXRestCatalogProductPropertyListResult,
      iBXRestParamCatalogProductPropertyList
    >([$catalog, $productProperty, $list], param, 'productProperties')
  }
  /**
   * Обновляет свойство товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property/catalog-product-property-update.html
   */
  public update(param: iBXRestParamCatalogProductPropertyUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogProductPropertyUpdateResult,
      iBXRestCatalogProductPropertyUpdateResult,
      iBXRestParamCatalogProductPropertyUpdate
    >([$catalog, $productProperty, $update], param)
  }
}

