import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogProductPropertyFeatureAddResult,
  iBXRestCatalogProductPropertyFeatureGetAvailableFeaturesByPropertyResult,
  iBXRestCatalogProductPropertyFeatureGetFieldsResult,
  iBXRestCatalogProductPropertyFeatureListResult,
  iBXRestParamCatalogProductPropertyFeatureAdd,
  iBXRestParamCatalogProductPropertyFeatureGetAvailableFeaturesByProperty,
  iBXRestParamCatalogProductPropertyFeatureList,
  iBXRestParamCatalogProductPropertyFeatureUpdate
} from '../../typification/rest/catalog/productpropertyfeature'
import type { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $get, $getAvailableFeaturesByProperty, $getFieldsExact, $list, $productPropertyFeature, $update } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogProductPropertyFeature  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет параметр свойства товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-feature/catalog-product-property-feature-add.html
   */
  public add(param: iBXRestParamCatalogProductPropertyFeatureAdd) {
    return this.Navvy.simple<
      iBXRestCatalogProductPropertyFeatureAddResult,
      iBXRestCatalogProductPropertyFeatureAddResult,
      iBXRestParamCatalogProductPropertyFeatureAdd
    >([$catalog, $productPropertyFeature, $add], param)
  }
  /**
   * Возвращает параметр свойства товара по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-feature/catalog-product-property-feature-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogProductPropertyFeatureAddResult,
      iBXRestCatalogProductPropertyFeatureAddResult,
      iBXRestParamCatalogGet
    >([$catalog, $productPropertyFeature, $get], param)
  }
  /**
   * Возвращает доступные параметры для указанного свойства
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-feature/catalog-product-property-feature-get-available-features-by-property.html
   */
  public getAvailableFeaturesByProperty(param: iBXRestParamCatalogProductPropertyFeatureGetAvailableFeaturesByProperty) {
    return this.Navvy.simple<
      iBXRestCatalogProductPropertyFeatureGetAvailableFeaturesByPropertyResult,
      iBXRestCatalogProductPropertyFeatureGetAvailableFeaturesByPropertyResult,
      iBXRestParamCatalogProductPropertyFeatureGetAvailableFeaturesByProperty
    >([
    $catalog, $productPropertyFeature, $getAvailableFeaturesByProperty
  ], param)
  }
  /**
   * Возвращает описание полей параметра свойства
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-feature/catalog-product-property-feature-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogProductPropertyFeatureGetFieldsResult>(
      [$catalog, $productPropertyFeature, $getFieldsExact]
    )
  }
  /**
   * Возвращает список параметров свойств товаров
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-feature/catalog-product-property-feature-list.html
   */
  public list(param: iBXRestParamCatalogProductPropertyFeatureList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogProductPropertyFeatureListResult,
      iBXRestCatalogProductPropertyFeatureListResult,
      iBXRestParamCatalogProductPropertyFeatureList
    >([$catalog, $productPropertyFeature, $list], param, 'productPropertyFeatures')
  }
  /**
   * Обновляет параметр свойства товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-property-feature/catalog-product-property-feature-update.html
   */
  public update(param: iBXRestParamCatalogProductPropertyFeatureUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogProductPropertyFeatureAddResult,
      iBXRestCatalogProductPropertyFeatureAddResult,
      iBXRestParamCatalogProductPropertyFeatureUpdate
    >([$catalog, $productPropertyFeature, $update], param)
  }
}

