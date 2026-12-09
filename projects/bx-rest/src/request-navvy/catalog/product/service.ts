import { Navvy } from '../../../services/navvy'
import type {
  iBXRestCatalogProductServiceAddResult,
  iBXRestCatalogProductServiceGetFieldsByFilterResult,
  iBXRestCatalogProductServiceGetResult,
  iBXRestCatalogProductServiceListResult,
  iBXRestCatalogProductServiceUpdateResult,
  iBXRestParamCatalogProductServiceAdd,
  iBXRestParamCatalogProductServiceDownload,
  iBXRestParamCatalogProductServiceUpdate
} from '../../../typification/rest/catalog/product/service'
import {
  iBXRestParamCatalogFieldsByFilter,
  iBXRestParamCatalogGet,
  iBXRestParamCatalogProductList
} from '../../../typification/rest/catalog'
import { $add, $catalog, $delete, $download, $get, $getFieldsByFilter, $list, $product, $service, $update } from '../../../consts/part-name-methods'

export class BXRestNavvyCatalogProductService  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет услугу
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/service/catalog-product-service-add.html
   */
  public add(param: iBXRestParamCatalogProductServiceAdd) {
    return this.Navvy.simple<
      iBXRestCatalogProductServiceAddResult,
      iBXRestCatalogProductServiceAddResult,
      iBXRestParamCatalogProductServiceAdd
    >([$catalog, $product, $service, $add], param)
  }
  /**
   * Удаляет услугу
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/service/catalog-product-service-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $product, $service, $delete], param)
  }
  /**
   * Скачивает изображение услуги
   * Успешный HTTP-ответ содержит файл без JSON-поля result.
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/service/catalog-product-service-download.html
   */
  public download(param: iBXRestParamCatalogProductServiceDownload) {
    return this.Navvy.simple<
      never,
      never,
      iBXRestParamCatalogProductServiceDownload
    >([$catalog, $product, $service, $download], param)
  }
  /**
   * Возвращает услугу по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/service/catalog-product-service-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogProductServiceGetResult,
      iBXRestCatalogProductServiceGetResult,
      iBXRestParamCatalogGet
    >([$catalog, $product, $service, $get], param)
  }
  /**
   * Возвращает описание полей услуг с учётом фильтра
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/service/catalog-product-service-get-fields-by-filter.html
   */
  public getFieldsByFilter(param: iBXRestParamCatalogFieldsByFilter) {
    return this.Navvy.simple<
      iBXRestCatalogProductServiceGetFieldsByFilterResult,
      iBXRestCatalogProductServiceGetFieldsByFilterResult,
      iBXRestParamCatalogFieldsByFilter
    >([
    $catalog, $product, $service, $getFieldsByFilter
  ], param)
  }
  /**
   * Возвращает список услуг
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/service/catalog-product-service-list.html
   */
  public list(param: iBXRestParamCatalogProductList) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogProductServiceListResult,
      iBXRestCatalogProductServiceListResult,
      iBXRestParamCatalogProductList
    >([$catalog, $product, $service, $list], param, 'services')
  }
  /**
   * Обновляет услугу
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/service/catalog-product-service-update.html
   */
  public update(param: iBXRestParamCatalogProductServiceUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogProductServiceUpdateResult,
      iBXRestCatalogProductServiceUpdateResult,
      iBXRestParamCatalogProductServiceUpdate
    >([$catalog, $product, $service, $update], param)
  }
}
