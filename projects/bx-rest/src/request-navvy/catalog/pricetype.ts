import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogPriceTypeAddResult,
  iBXRestCatalogPriceTypeGetFieldsResult,
  iBXRestCatalogPriceTypeListResult,
  iBXRestParamCatalogPriceTypeAdd,
  iBXRestParamCatalogPriceTypeList,
  iBXRestParamCatalogPriceTypeUpdate
} from '../../typification/rest/catalog/pricetype'
import type { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $get, $getFieldsExact, $list, $priceType, $update } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogPriceType  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет тип цены
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/catalog-price-type-add.html
   */
  public add(param: iBXRestParamCatalogPriceTypeAdd) {
    return this.Navvy.simple<
      iBXRestCatalogPriceTypeAddResult,
      iBXRestCatalogPriceTypeAddResult,
      iBXRestParamCatalogPriceTypeAdd
    >([$catalog, $priceType, $add], param)
  }
  /**
   * Удаляет тип цены
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/catalog-price-type-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $priceType, $delete], param)
  }
  /**
   * Возвращает тип цены по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/catalog-price-type-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogPriceTypeAddResult,
      iBXRestCatalogPriceTypeAddResult,
      iBXRestParamCatalogGet
    >([$catalog, $priceType, $get], param)
  }
  /**
   * Возвращает описание полей типа цены
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/catalog-price-type-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogPriceTypeGetFieldsResult>([$catalog, $priceType, $getFieldsExact])
  }
  /**
   * Возвращает список типов цен
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/catalog-price-type-list.html
   */
  public list(param: iBXRestParamCatalogPriceTypeList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogPriceTypeListResult,
      iBXRestCatalogPriceTypeListResult,
      iBXRestParamCatalogPriceTypeList
    >([$catalog, $priceType, $list], param, 'priceTypes')
  }
  /**
   * Обновляет тип цены
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/catalog-price-type-update.html
   */
  public update(param: iBXRestParamCatalogPriceTypeUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogPriceTypeAddResult,
      iBXRestCatalogPriceTypeAddResult,
      iBXRestParamCatalogPriceTypeUpdate
    >([$catalog, $priceType, $update], param)
  }
}

