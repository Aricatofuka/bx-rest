import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogMeasureAddResult,
  iBXRestCatalogMeasureGetFieldsResult,
  iBXRestCatalogMeasureListResult,
  iBXRestParamCatalogMeasureAdd,
  iBXRestParamCatalogMeasureList,
  iBXRestParamCatalogMeasureUpdate
} from '../../typification/rest/catalog/measure'
import type { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $get, $getFieldsExact, $list, $measure, $update } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogMeasure  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет единицу измерения
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/measure/catalog-measure-add.html
   */
  public add(param: iBXRestParamCatalogMeasureAdd) {
    return this.Navvy.simple<
      iBXRestCatalogMeasureAddResult,
      iBXRestCatalogMeasureAddResult,
      iBXRestParamCatalogMeasureAdd
    >([$catalog, $measure, $add], param)
  }
  /**
   * Удаляет единицу измерения
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/measure/catalog-measure-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $measure, $delete], param)
  }
  /**
   * Возвращает единицу измерения по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/measure/catalog-measure-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogMeasureAddResult,
      iBXRestCatalogMeasureAddResult,
      iBXRestParamCatalogGet
    >([$catalog, $measure, $get], param)
  }
  /**
   * Возвращает описание полей единицы измерения
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/measure/catalog-measure-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogMeasureGetFieldsResult>([$catalog, $measure, $getFieldsExact])
  }
  /**
   * Возвращает список единиц измерения
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/measure/catalog-measure-list.html
   */
  public list(param: iBXRestParamCatalogMeasureList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogMeasureListResult,
      iBXRestCatalogMeasureListResult,
      iBXRestParamCatalogMeasureList
    >([$catalog, $measure, $list], param, 'measures')
  }
  /**
   * Обновляет единицу измерения
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/measure/catalog-measure-update.html
   */
  public update(param: iBXRestParamCatalogMeasureUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogMeasureAddResult,
      iBXRestCatalogMeasureAddResult,
      iBXRestParamCatalogMeasureUpdate
    >([$catalog, $measure, $update], param)
  }
}

