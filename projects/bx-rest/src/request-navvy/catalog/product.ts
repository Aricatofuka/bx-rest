import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogProductAddResult,
  iBXRestCatalogProductGetFieldsByFilterResult,
  iBXRestCatalogProductGetResult,
  iBXRestCatalogProductListResult,
  iBXRestParamCatalogProductAdd,
  iBXRestParamCatalogProductDownload,
  iBXRestParamCatalogProductUpdate
} from '../../typification/rest/catalog/product'
import {
  iBXRestParamCatalogFieldsByFilter,
  iBXRestParamCatalogGet,
  iBXRestParamCatalogProductList
} from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $download, $get, $getFieldsByFilter, $list, $product, $update } from '../../consts/part-name-methods'
import { BXRestNavvyCatalogProductOffer } from './product/offer'
import { BXRestNavvyCatalogProductService } from './product/service'
import { BXRestNavvyCatalogProductSku } from './product/sku'

export class BXRestNavvyCatalogProduct  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Товары-вариации, торговые предложения (`catalog.product.offer.*`).
   */
  public readonly offer = new BXRestNavvyCatalogProductOffer()
  /**
   * Услуги (`catalog.product.service.*`).
   */
  public readonly service = new BXRestNavvyCatalogProductService()
  /**
   * Товары с вариациями, SKU (`catalog.product.sku.*`).
   */
  public readonly sku = new BXRestNavvyCatalogProductSku()
  /**
   * Добавляет товар
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/catalog-product-add.html
   */
  public add(param: iBXRestParamCatalogProductAdd) {
    return this.Navvy.simple<
      iBXRestCatalogProductAddResult,
      iBXRestCatalogProductAddResult,
      iBXRestParamCatalogProductAdd
    >([$catalog, $product, $add], param)
  }
  /**
   * Удаляет товар
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/catalog-product-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $product, $delete], param)
  }
  /**
   * Скачивает изображение товара
   * Успешный HTTP-ответ содержит файл без JSON-поля result.
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/catalog-product-download.html
   */
  public download(param: iBXRestParamCatalogProductDownload) {
    return this.Navvy.simple<
      never,
      never,
      iBXRestParamCatalogProductDownload
    >([$catalog, $product, $download], param)
  }
  /**
   * Возвращает товар по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/catalog-product-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogProductGetResult,
      iBXRestCatalogProductGetResult,
      iBXRestParamCatalogGet
    >([$catalog, $product, $get], param)
  }
  /**
   * Возвращает описание полей товаров с учётом фильтра
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/catalog-product-get-fields-by-filter.html
   */
  public getFieldsByFilter(param: iBXRestParamCatalogFieldsByFilter) {
    return this.Navvy.simple<
      iBXRestCatalogProductGetFieldsByFilterResult,
      iBXRestCatalogProductGetFieldsByFilterResult,
      iBXRestParamCatalogFieldsByFilter
    >([$catalog, $product, $getFieldsByFilter], param)
  }
  /**
   * Возвращает список товаров
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/catalog-product-list.html
   */
  public list(param: iBXRestParamCatalogProductList) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogProductListResult,
      iBXRestCatalogProductListResult,
      iBXRestParamCatalogProductList
    >([$catalog, $product, $list], param, 'products')
  }
  /**
   * Обновляет товар
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/catalog-product-update.html
   */
  public update(param: iBXRestParamCatalogProductUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogProductAddResult,
      iBXRestCatalogProductAddResult,
      iBXRestParamCatalogProductUpdate
    >([$catalog, $product, $update], param)
  }
}
