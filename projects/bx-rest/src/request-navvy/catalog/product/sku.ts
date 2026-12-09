import { Navvy } from '../../../services/navvy'
import type {
  iBXRestCatalogProductSkuAddResult,
  iBXRestCatalogProductSkuGetFieldsByFilterResult,
  iBXRestCatalogProductSkuGetResult,
  iBXRestCatalogProductSkuListResult,
  iBXRestParamCatalogProductSkuAdd,
  iBXRestParamCatalogProductSkuDownload,
  iBXRestParamCatalogProductSkuUpdate
} from '../../../typification/rest/catalog/product/sku'
import {
  iBXRestParamCatalogFieldsByFilter,
  iBXRestParamCatalogGet,
  iBXRestParamCatalogProductList
} from '../../../typification/rest/catalog'
import { $add, $catalog, $delete, $download, $get, $getFieldsByFilter, $list, $product, $sku, $update } from '../../../consts/part-name-methods'

export class BXRestNavvyCatalogProductSku  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет товар с вариациями (SKU)
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/sku/catalog-product-sku-add.html
   */
  public add(param: iBXRestParamCatalogProductSkuAdd) {
    return this.Navvy.simple<
      iBXRestCatalogProductSkuAddResult,
      iBXRestCatalogProductSkuAddResult,
      iBXRestParamCatalogProductSkuAdd
    >([$catalog, $product, $sku, $add], param)
  }
  /**
   * Удаляет товар с вариациями
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/sku/catalog-product-sku-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $product, $sku, $delete], param)
  }
  /**
   * Скачивает изображение товара с вариациями
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/sku/catalog-product-sku-download.html
   */
  public download(param: iBXRestParamCatalogProductSkuDownload) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogProductSkuDownload
    >([$catalog, $product, $sku, $download], param)
  }
  /**
   * Возвращает товар с вариациями по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/sku/catalog-product-sku-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogProductSkuGetResult,
      iBXRestCatalogProductSkuGetResult,
      iBXRestParamCatalogGet
    >([$catalog, $product, $sku, $get], param)
  }
  /**
   * Возвращает описание полей товаров с вариациями с учётом фильтра
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/sku/catalog-product-sku-get-fields-by-filter.html
   */
  public getFieldsByFilter(param: iBXRestParamCatalogFieldsByFilter) {
    return this.Navvy.simple<
      iBXRestCatalogProductSkuGetFieldsByFilterResult,
      iBXRestCatalogProductSkuGetFieldsByFilterResult,
      iBXRestParamCatalogFieldsByFilter
    >([
    $catalog, $product, $sku, $getFieldsByFilter
  ], param)
  }
  /**
   * Возвращает список товаров с вариациями
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/sku/catalog-product-sku-list.html
   */
  public list(param: iBXRestParamCatalogProductList) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogProductSkuListResult,
      iBXRestCatalogProductSkuListResult,
      iBXRestParamCatalogProductList
    >([$catalog, $product, $sku, $list], param, 'units')
  }
  /**
   * Обновляет товар с вариациями
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/sku/catalog-product-sku-update.html
   */
  public update(param: iBXRestParamCatalogProductSkuUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogProductSkuAddResult,
      iBXRestCatalogProductSkuAddResult,
      iBXRestParamCatalogProductSkuUpdate
    >([$catalog, $product, $sku, $update], param)
  }
}
