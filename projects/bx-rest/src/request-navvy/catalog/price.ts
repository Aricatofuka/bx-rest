import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogPriceAddResult,
  iBXRestCatalogPriceGetFieldsResult,
  iBXRestCatalogPriceGetResult,
  iBXRestCatalogPriceListResult,
  iBXRestCatalogPriceModifyResult,
  iBXRestParamCatalogPriceAdd,
  iBXRestParamCatalogPriceList,
  iBXRestParamCatalogPriceModify,
  iBXRestParamCatalogPriceUpdate
} from '../../typification/rest/catalog/price'
import { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $get, $getFieldsExact, $list, $modify, $price, $update } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogPrice  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет цену
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price/catalog-price-add.html
   */
  public add(param: iBXRestParamCatalogPriceAdd) {
    return this.Navvy.simple<
      iBXRestCatalogPriceAddResult,
      iBXRestCatalogPriceAddResult,
      iBXRestParamCatalogPriceAdd
    >([$catalog, $price, $add], param)
  }
  /**
   * Удаляет цену
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price/catalog-price-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $price, $delete], param)
  }
  /**
   * Возвращает цену по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price/catalog-price-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogPriceGetResult,
      iBXRestCatalogPriceGetResult,
      iBXRestParamCatalogGet
    >([$catalog, $price, $get], param)
  }
  /**
   * Возвращает описание полей цены
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price/catalog-price-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogPriceGetFieldsResult>([$catalog, $price, $getFieldsExact])
  }
  /**
   * Возвращает список цен
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price/catalog-price-list.html
   */
  public list(param: iBXRestParamCatalogPriceList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogPriceListResult,
      iBXRestCatalogPriceListResult,
      iBXRestParamCatalogPriceList
    >([$catalog, $price, $list], param, 'prices')
  }
  /**
   * Устанавливает или изменяет цену товара, создавая запись при её отсутствии
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price/catalog-price-modify.html
   */
  public modify(param: iBXRestParamCatalogPriceModify) {
    return this.Navvy.simple<
      iBXRestCatalogPriceModifyResult,
      iBXRestCatalogPriceModifyResult,
      iBXRestParamCatalogPriceModify
    >([$catalog, $price, $modify], param)
  }
  /**
   * Обновляет цену
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price/catalog-price-update.html
   */
  public update(param: iBXRestParamCatalogPriceUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogPriceGetResult,
      iBXRestCatalogPriceGetResult,
      iBXRestParamCatalogPriceUpdate
    >([$catalog, $price, $update], param)
  }
}
