import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogPriceTypeLangAddResult,
  iBXRestCatalogPriceTypeLangGetFieldsResult,
  iBXRestCatalogPriceTypeLangGetLanguagesResult,
  iBXRestCatalogPriceTypeLangListResult,
  iBXRestParamCatalogPriceTypeLangAdd,
  iBXRestParamCatalogPriceTypeLangList,
  iBXRestParamCatalogPriceTypeLangUpdate
} from '../../typification/rest/catalog/pricetypelang'
import type { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $get, $getFieldsExact, $getLanguages, $list, $priceTypeLang, $update } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogPriceTypeLang  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет перевод названия типа цены
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/price-type-lang/catalog-price-type-lang-add.html
   */
  public add(param: iBXRestParamCatalogPriceTypeLangAdd) {
    return this.Navvy.simple<
      iBXRestCatalogPriceTypeLangAddResult,
      iBXRestCatalogPriceTypeLangAddResult,
      iBXRestParamCatalogPriceTypeLangAdd
    >([$catalog, $priceTypeLang, $add], param)
  }
  /**
   * Удаляет перевод названия типа цены
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/price-type-lang/catalog-price-type-lang-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $priceTypeLang, $delete], param)
  }
  /**
   * Возвращает перевод названия типа цены
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/price-type-lang/catalog-price-type-lang-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogPriceTypeLangAddResult,
      iBXRestCatalogPriceTypeLangAddResult,
      iBXRestParamCatalogGet
    >([$catalog, $priceTypeLang, $get], param)
  }
  /**
   * Возвращает описание полей перевода названия типа цены
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/price-type-lang/catalog-price-type-lang-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogPriceTypeLangGetFieldsResult>([$catalog, $priceTypeLang, $getFieldsExact])
  }
  /**
   * Возвращает список доступных языков портала
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/price-type-lang/catalog-price-type-lang-get-languages.html
   */
  public getLanguages() {
    return this.Navvy.simple<iBXRestCatalogPriceTypeLangGetLanguagesResult>([$catalog, $priceTypeLang, $getLanguages])
  }
  /**
   * Возвращает список переводов названий типов цен
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/price-type-lang/catalog-price-type-lang-list.html
   */
  public list(param: iBXRestParamCatalogPriceTypeLangList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogPriceTypeLangListResult,
      iBXRestCatalogPriceTypeLangListResult,
      iBXRestParamCatalogPriceTypeLangList
    >([$catalog, $priceTypeLang, $list], param, 'priceTypeLangs')
  }
  /**
   * Обновляет перевод названия типа цены
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/price-type-lang/catalog-price-type-lang-update.html
   */
  public update(param: iBXRestParamCatalogPriceTypeLangUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogPriceTypeLangAddResult,
      iBXRestCatalogPriceTypeLangAddResult,
      iBXRestParamCatalogPriceTypeLangUpdate
    >([$catalog, $priceTypeLang, $update], param)
  }
}

