import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogSectionAddResult,
  iBXRestCatalogSectionGetFieldsResult,
  iBXRestCatalogSectionGetResult,
  iBXRestCatalogSectionListResult,
  iBXRestParamCatalogSectionAdd,
  iBXRestParamCatalogSectionUpdate
} from '../../typification/rest/catalog/section'
import {
  iBXRestParamCatalogGet,
  iBXRestParamCatalogSectionList
} from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $get, $getFieldsExact, $list, $section, $update } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogSection  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет раздел каталога
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/section/catalog-section-add.html
   */
  public add(param: iBXRestParamCatalogSectionAdd) {
    return this.Navvy.simple<
      iBXRestCatalogSectionAddResult,
      iBXRestCatalogSectionAddResult,
      iBXRestParamCatalogSectionAdd
    >([$catalog, $section, $add], param)
  }
  /**
   * Удаляет раздел каталога
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/section/catalog-section-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $section, $delete], param)
  }
  /**
   * Возвращает раздел каталога по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/section/catalog-section-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogSectionGetResult,
      iBXRestCatalogSectionGetResult,
      iBXRestParamCatalogGet
    >([$catalog, $section, $get], param)
  }
  /**
   * Возвращает описание полей раздела каталога
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/section/catalog-section-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogSectionGetFieldsResult>([$catalog, $section, $getFieldsExact])
  }
  /**
   * Возвращает список разделов каталога
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/section/catalog-section-list.html
   */
  public list(param: iBXRestParamCatalogSectionList) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogSectionListResult,
      iBXRestCatalogSectionListResult,
      iBXRestParamCatalogSectionList
    >([$catalog, $section, $list], param, 'sections')
  }
  /**
   * Обновляет раздел каталога
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/section/catalog-section-update.html
   */
  public update(param: iBXRestParamCatalogSectionUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogSectionAddResult,
      iBXRestCatalogSectionAddResult,
      iBXRestParamCatalogSectionUpdate
    >([$catalog, $section, $update], param)
  }
}
