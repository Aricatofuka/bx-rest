import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogProductPropertySectionGetResult,
  iBXRestCatalogProductPropertySectionListResult,
  iBXRestCatalogProductPropertySectionSetResult,
  iBXRestParamCatalogProductPropertySectionList,
  iBXRestParamCatalogProductPropertySectionSet
} from '../../typification/rest/catalog/productpropertysection'
import { iBXRestParamCatalogProductPropertySectionGet } from '../../typification/rest/catalog'
import { $catalog, $get, $list, $productPropertySection, $set } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogProductPropertySection  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает секционные настройки свойства
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-section/catalog-product-property-section-get.html
   */
  public get(param: iBXRestParamCatalogProductPropertySectionGet) {
    return this.Navvy.simple<
      iBXRestCatalogProductPropertySectionGetResult,
      iBXRestCatalogProductPropertySectionGetResult,
      iBXRestParamCatalogProductPropertySectionGet
    >([$catalog, $productPropertySection, $get], param)
  }
  /**
   * Возвращает список секционных настроек свойств
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-section/catalog-product-property-section-list.html
   */
  public list(param: iBXRestParamCatalogProductPropertySectionList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogProductPropertySectionListResult,
      iBXRestCatalogProductPropertySectionListResult,
      iBXRestParamCatalogProductPropertySectionList
    >([$catalog, $productPropertySection, $list], param, 'productPropertySections')
  }
  /**
   * Устанавливает секционные настройки свойства
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-section/catalog-product-property-section-set.html
   */
  public set(param: iBXRestParamCatalogProductPropertySectionSet) {
    return this.Navvy.simple<
      iBXRestCatalogProductPropertySectionSetResult,
      iBXRestCatalogProductPropertySectionSetResult,
      iBXRestParamCatalogProductPropertySectionSet
    >([$catalog, $productPropertySection, $set], param)
  }
}
