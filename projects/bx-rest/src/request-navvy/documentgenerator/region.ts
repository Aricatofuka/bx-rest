import { Navvy } from '../../services/navvy'
import type {
  iBXRestDocumentgeneratorRegionAddResult,
  iBXRestDocumentgeneratorRegionListResult,
  iBXRestParamDocumentgeneratorRegionAdd,
  iBXRestParamDocumentgeneratorRegionDelete,
  iBXRestParamDocumentgeneratorRegionGet,
  iBXRestParamDocumentgeneratorRegionUpdate
} from '../../typification/rest/documentgenerator/region'
import { $add, $delete, $documentgenerator, $get, $list, $region, $update } from '../../consts/part-name-methods'

export class BXRestNavvyDocumentGeneratorRegion  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет пользовательский регион
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/region/document-generator-region-add.html
   */
  add(param: iBXRestParamDocumentgeneratorRegionAdd) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorRegionAddResult,
      iBXRestDocumentgeneratorRegionAddResult,
      iBXRestParamDocumentgeneratorRegionAdd
    >([$documentgenerator, $region, $add], param)
  }

  /**
   * Удаляет пользовательский регион
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/region/document-generator-region-delete.html
   */
  delete(param: iBXRestParamDocumentgeneratorRegionDelete) {
    return this.Navvy.simple<
      null,
      null,
      iBXRestParamDocumentgeneratorRegionDelete
    >([$documentgenerator, $region, $delete], param)
  }

  /**
   * Возвращает данные региона по идентификатору или коду
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/region/document-generator-region-get.html
   */
  get(param: iBXRestParamDocumentgeneratorRegionGet) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorRegionAddResult,
      iBXRestDocumentgeneratorRegionAddResult,
      iBXRestParamDocumentgeneratorRegionGet
    >([$documentgenerator, $region, $get], param)
  }

  /**
   * Возвращает список предустановленных и пользовательских регионов
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/region/document-generator-region-list.html
   */
  list() {
    return this.Navvy.simple<iBXRestDocumentgeneratorRegionListResult>([$documentgenerator, $region, $list])
  }

  /**
   * Обновляет пользовательский регион
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/region/document-generator-region-update.html
   */
  update(param: iBXRestParamDocumentgeneratorRegionUpdate) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorRegionAddResult,
      iBXRestDocumentgeneratorRegionAddResult,
      iBXRestParamDocumentgeneratorRegionUpdate
    >([$documentgenerator, $region, $update], param)
  }
}

