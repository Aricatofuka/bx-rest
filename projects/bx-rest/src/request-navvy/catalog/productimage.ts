import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogProductImageAddResult,
  iBXRestCatalogProductImageGetFieldsResult,
  iBXRestCatalogProductImageListResult,
  iBXRestParamCatalogProductImageAdd,
  iBXRestParamCatalogProductImageDelete,
  iBXRestParamCatalogProductImageGet
} from '../../typification/rest/catalog/productimage'
import type { iBXRestParamCatalogProductImageList } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $get, $getFieldsExact, $list, $productImage } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogProductImage  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет изображение товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-image/catalog-product-image-add.html
   */
  public add(param: iBXRestParamCatalogProductImageAdd) {
    return this.Navvy.simple<
      iBXRestCatalogProductImageAddResult,
      iBXRestCatalogProductImageAddResult,
      iBXRestParamCatalogProductImageAdd
    >([$catalog, $productImage, $add], param)
  }
  /**
   * Удаляет изображение товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-image/catalog-product-image-delete.html
   */
  public delete(param: iBXRestParamCatalogProductImageDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogProductImageDelete
    >([$catalog, $productImage, $delete], param)
  }
  /**
   * Возвращает изображение товара по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-image/catalog-product-image-get.html
   */
  public get(param: iBXRestParamCatalogProductImageGet) {
    return this.Navvy.simple<
      iBXRestCatalogProductImageAddResult,
      iBXRestCatalogProductImageAddResult,
      iBXRestParamCatalogProductImageGet
    >([$catalog, $productImage, $get], param)
  }
  /**
   * Возвращает описание полей изображения товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-image/catalog-product-image-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogProductImageGetFieldsResult>([$catalog, $productImage, $getFieldsExact])
  }
  /**
   * Возвращает список изображений товара
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product-image/catalog-product-image-list.html
   */
  public list(param: iBXRestParamCatalogProductImageList) {
    return this.Navvy.simple<
      iBXRestCatalogProductImageListResult,
      iBXRestCatalogProductImageListResult,
      iBXRestParamCatalogProductImageList
    >([$catalog, $productImage, $list], param)
  }
}
