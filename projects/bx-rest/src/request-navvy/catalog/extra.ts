import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogExtraGetFieldsResult,
  iBXRestCatalogExtraGetResult,
  iBXRestCatalogExtraListResult,
  iBXRestParamCatalogExtraList
} from '../../typification/rest/catalog/extra'
import { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $catalog, $extra, $get, $getFieldsExact, $list } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogExtra  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает наценку по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/extra/catalog-extra-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogExtraGetResult,
      iBXRestCatalogExtraGetResult,
      iBXRestParamCatalogGet
    >([$catalog, $extra, $get], param)
  }
  /**
   * Возвращает описание полей наценки
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/extra/catalog-extra-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogExtraGetFieldsResult>([$catalog, $extra, $getFieldsExact])
  }
  /**
   * Возвращает список наценок
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/extra/catalog-extra-list.html
   */
  public list(param: iBXRestParamCatalogExtraList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogExtraListResult,
      iBXRestCatalogExtraListResult,
      iBXRestParamCatalogExtraList
    >([$catalog, $extra, $list], param, 'extras')
  }
}
