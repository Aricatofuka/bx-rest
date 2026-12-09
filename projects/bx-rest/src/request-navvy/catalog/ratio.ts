import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogRatioGetFieldsResult,
  iBXRestCatalogRatioGetResult,
  iBXRestCatalogRatioListResult,
  iBXRestParamCatalogRatioList
} from '../../typification/rest/catalog/ratio'
import { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $catalog, $get, $getFieldsExact, $list, $ratio } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogRatio  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает коэффициент единицы измерения по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/ratio/catalog-ratio-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogRatioGetResult,
      iBXRestCatalogRatioGetResult,
      iBXRestParamCatalogGet
    >([$catalog, $ratio, $get], param)
  }
  /**
   * Возвращает описание полей коэффициента единицы измерения
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/ratio/catalog-ratio-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogRatioGetFieldsResult>([$catalog, $ratio, $getFieldsExact])
  }
  /**
   * Возвращает список коэффициентов единиц измерения
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/ratio/catalog-ratio-list.html
   */
  public list(param: iBXRestParamCatalogRatioList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogRatioListResult,
      iBXRestCatalogRatioListResult,
      iBXRestParamCatalogRatioList
    >([$catalog, $ratio, $list], param, 'ratios')
  }
}
