import { Navvy } from '../../../services/navvy'
import type {
  iBXRestCatalogProductOfferAddResult,
  iBXRestCatalogProductOfferGetFieldsByFilterResult,
  iBXRestCatalogProductOfferListResult,
  iBXRestParamCatalogProductOfferAdd,
  iBXRestParamCatalogProductOfferDownload,
  iBXRestParamCatalogProductOfferUpdate
} from '../../../typification/rest/catalog/product/offer'
import {
  iBXRestParamCatalogFieldsByFilter,
  iBXRestParamCatalogGet,
  iBXRestParamCatalogProductList
} from '../../../typification/rest/catalog'
import { $add, $catalog, $delete, $download, $get, $getFieldsByFilter, $list, $offer, $product, $update } from '../../../consts/part-name-methods'

export class BXRestNavvyCatalogProductOffer  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет товар-вариацию (торговое предложение)
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/offer/catalog-product-offer-add.html
   */
  public add(param: iBXRestParamCatalogProductOfferAdd) {
    return this.Navvy.simple<
      iBXRestCatalogProductOfferAddResult,
      iBXRestCatalogProductOfferAddResult,
      iBXRestParamCatalogProductOfferAdd
    >([$catalog, $product, $offer, $add], param)
  }
  /**
   * Удаляет товар-вариацию
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/offer/catalog-product-offer-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $product, $offer, $delete], param)
  }
  /**
   * Скачивает изображение товара-вариации
   * Успешный HTTP-ответ содержит файл без JSON-поля result.
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/offer/catalog-product-offer-download.html
   */
  public download(param: iBXRestParamCatalogProductOfferDownload) {
    return this.Navvy.simple<
      never,
      never,
      iBXRestParamCatalogProductOfferDownload
    >([$catalog, $product, $offer, $download], param)
  }
  /**
   * Возвращает товар-вариацию по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/offer/catalog-product-offer-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogProductOfferAddResult,
      iBXRestCatalogProductOfferAddResult,
      iBXRestParamCatalogGet
    >([$catalog, $product, $offer, $get], param)
  }
  /**
   * Возвращает описание полей товаров-вариаций с учётом фильтра
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/offer/catalog-product-offer-get-fields-by-filter.html
   */
  public getFieldsByFilter(param: iBXRestParamCatalogFieldsByFilter) {
    return this.Navvy.simple<
      iBXRestCatalogProductOfferGetFieldsByFilterResult,
      iBXRestCatalogProductOfferGetFieldsByFilterResult,
      iBXRestParamCatalogFieldsByFilter
    >([
    $catalog, $product, $offer, $getFieldsByFilter
  ], param)
  }
  /**
   * Возвращает список товаров-вариаций
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/offer/catalog-product-offer-list.html
   */
  public list(param: iBXRestParamCatalogProductList) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogProductOfferListResult,
      iBXRestCatalogProductOfferListResult,
      iBXRestParamCatalogProductList
    >([$catalog, $product, $offer, $list], param, 'offers')
  }
  /**
   * Обновляет товар-вариацию
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/product/offer/catalog-product-offer-update.html
   */
  public update(param: iBXRestParamCatalogProductOfferUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogProductOfferAddResult,
      iBXRestCatalogProductOfferAddResult,
      iBXRestParamCatalogProductOfferUpdate
    >([$catalog, $product, $offer, $update], param)
  }
}
