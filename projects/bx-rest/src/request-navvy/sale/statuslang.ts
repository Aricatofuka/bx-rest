import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleStatusLangAdd,
  iBXRestParamSaleStatusLangDeleteByFilter,
  iBXRestParamSaleStatusLangList,
  iBXRestSaleStatusLangAddResult,
  iBXRestSaleStatusLangGetFieldsResult,
  iBXRestSaleStatusLangGetListLangsResult,
  iBXRestSaleStatusLangListResult
} from '../../typification/rest/sale/statuslang'
import { $add, $deleteByFilter, $getFieldsExact, $getListLangs, $list, $sale, $statusLang } from '../../consts/part-name-methods'

export class BXRestNavvySaleStatusLang  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет локализацию статуса
   * @see https://apidocs.bitrix24.ru/api-reference/sale/status-lang/sale-status-lang-add.html
   */
  public add(param: iBXRestParamSaleStatusLangAdd) {
    return this.Navvy.simple<
      iBXRestSaleStatusLangAddResult,
      iBXRestSaleStatusLangAddResult,
      iBXRestParamSaleStatusLangAdd
    >([$sale, $statusLang, $add], param)
  }
  /**
   * Удаляет локализации статуса по фильтру
   * @see https://apidocs.bitrix24.ru/api-reference/sale/status-lang/sale-status-lang-delete-by-filter.html
   */
  public deleteByFilter(param: iBXRestParamSaleStatusLangDeleteByFilter) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleStatusLangDeleteByFilter
    >([$sale, $statusLang, $deleteByFilter], param)
  }
  /**
   * Возвращает описание полей локализации статуса
   * @see https://apidocs.bitrix24.ru/api-reference/sale/status-lang/sale-status-lang-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSaleStatusLangGetFieldsResult>([$sale, $statusLang, $getFieldsExact])
  }
  /**
   * Возвращает список доступных языков локализации статусов
   * @see https://apidocs.bitrix24.ru/api-reference/sale/status-lang/sale-status-lang-get-list-langs.html
   */
  public getListLangs() {
    return this.Navvy.simple<iBXRestSaleStatusLangGetListLangsResult>([$sale, $statusLang, $getListLangs])
  }
  /**
   * Возвращает список локализаций статусов
   * @see https://apidocs.bitrix24.ru/api-reference/sale/status-lang/sale-status-lang-list.html
   */
  public list(param: iBXRestParamSaleStatusLangList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSaleStatusLangListResult,
      iBXRestSaleStatusLangListResult,
      iBXRestParamSaleStatusLangList
    >([$sale, $statusLang, $list], param, 'statusLangs')
  }
}

