import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogCatalogAddResult,
  iBXRestCatalogCatalogDeleteResult,
  iBXRestCatalogCatalogGetFieldsResult,
  iBXRestCatalogCatalogGetResult,
  iBXRestCatalogCatalogListResult,
  iBXRestParamCatalogCatalogAdd,
  iBXRestParamCatalogCatalogList,
  iBXRestParamCatalogCatalogUpdate
} from '../../typification/rest/catalog/catalog'
import type { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $get, $getFieldsExact, $isOffers, $list, $update } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogCatalog  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Регистрирует инфоблок как торговый каталог
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/catalog/catalog-catalog-add.html
   */
  public add(param: iBXRestParamCatalogCatalogAdd) {
    return this.Navvy.simple<
      iBXRestCatalogCatalogAddResult,
      iBXRestCatalogCatalogAddResult,
      iBXRestParamCatalogCatalogAdd
    >([$catalog, $catalog, $add], param)
  }
  /**
   * Отменяет регистрацию инфоблока как торгового каталога
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/catalog/catalog-catalog-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogCatalogDeleteResult,
      iBXRestCatalogCatalogDeleteResult,
      iBXRestParamCatalogGet
    >([$catalog, $catalog, $delete], param)
  }
  /**
   * Возвращает параметры торгового каталога
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/catalog/catalog-catalog-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogCatalogGetResult,
      iBXRestCatalogCatalogGetResult,
      iBXRestParamCatalogGet
    >([$catalog, $catalog, $get], param)
  }
  /**
   * Возвращает описание полей торгового каталога
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/catalog/catalog-catalog-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogCatalogGetFieldsResult>([$catalog, $catalog, $getFieldsExact])
  }
  /**
   * Проверяет, содержит ли каталог товары-вариации (SKU)
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/catalog/catalog-catalog-is-offers.html
   */
  public isOffers(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $catalog, $isOffers], param)
  }
  /**
   * Возвращает список торговых каталогов
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/catalog/catalog-catalog-list.html
   */
  public list(param: iBXRestParamCatalogCatalogList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogCatalogListResult,
      iBXRestCatalogCatalogListResult,
      iBXRestParamCatalogCatalogList
    >([$catalog, $catalog, $list], param, 'catalogs')
  }
  /**
   * Обновляет параметры торгового каталога
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/catalog/catalog-catalog-update.html
   */
  public update(param: iBXRestParamCatalogCatalogUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogCatalogAddResult,
      iBXRestCatalogCatalogAddResult,
      iBXRestParamCatalogCatalogUpdate
    >([$catalog, $catalog, $update], param)
  }
}

