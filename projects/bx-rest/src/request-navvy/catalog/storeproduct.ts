import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogStoreProductGetFieldsResult,
  iBXRestCatalogStoreProductGetResult,
  iBXRestCatalogStoreProductListResult,
  iBXRestParamCatalogStoreProductList
} from '../../typification/rest/catalog/storeproduct'
import { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $catalog, $get, $getFieldsExact, $list, $storeProduct } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogStoreProduct  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает остаток товара на складе
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/store-product/catalog-store-product-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogStoreProductGetResult,
      iBXRestCatalogStoreProductGetResult,
      iBXRestParamCatalogGet
    >([$catalog, $storeProduct, $get], param)
  }
  /**
   * Возвращает описание полей остатка товара на складе
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/store-product/catalog-store-product-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogStoreProductGetFieldsResult>([$catalog, $storeProduct, $getFieldsExact])
  }
  /**
   * Возвращает список остатков товаров на складах
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/store-product/catalog-store-product-list.html
   */
  public list(param: iBXRestParamCatalogStoreProductList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogStoreProductListResult,
      iBXRestCatalogStoreProductListResult,
      iBXRestParamCatalogStoreProductList
    >([$catalog, $storeProduct, $list], param, 'storeProducts')
  }
}
