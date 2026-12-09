import { Navvy } from '../../services/navvy'
import type {
  iBXRestDocumentgeneratorNumeratorAddResult,
  iBXRestDocumentgeneratorNumeratorGetResult,
  iBXRestDocumentgeneratorNumeratorListResult,
  iBXRestDocumentgeneratorNumeratorUpdateResult,
  iBXRestParamDocumentgeneratorNumeratorAdd,
  iBXRestParamDocumentgeneratorNumeratorDelete,
  iBXRestParamDocumentgeneratorNumeratorUpdate
} from '../../typification/rest/documentgenerator/numerator'
import type { iBXRestPagination } from '../../typification/rest/base/api-pagination-bx'
import { $add, $delete, $documentgenerator, $get, $list, $numerator, $update } from '../../consts/part-name-methods'

export class BXRestNavvyDocumentGeneratorNumerator  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет нумератор
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/numerators/document-generator-numerator-add.html
   */
  add(param: iBXRestParamDocumentgeneratorNumeratorAdd) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorNumeratorAddResult,
      iBXRestDocumentgeneratorNumeratorAddResult,
      iBXRestParamDocumentgeneratorNumeratorAdd
    >([$documentgenerator, $numerator, $add], param)
  }

  /**
   * Удаляет нумератор
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/numerators/document-generator-numerator-delete.html
   */
  delete(param: iBXRestParamDocumentgeneratorNumeratorDelete) {
    return this.Navvy.simple<
      null,
      null,
      iBXRestParamDocumentgeneratorNumeratorDelete
    >([$documentgenerator, $numerator, $delete], param)
  }

  /**
   * Возвращает нумератор по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/numerators/document-generator-numerator-get.html
   */
  get(param: iBXRestParamDocumentgeneratorNumeratorDelete) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorNumeratorGetResult,
      iBXRestDocumentgeneratorNumeratorGetResult,
      iBXRestParamDocumentgeneratorNumeratorDelete
    >([$documentgenerator, $numerator, $get], param)
  }

  /**
   * Возвращает список нумераторов
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/numerators/document-generator-numerator-list.html
   */
  list(param: iBXRestPagination = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestDocumentgeneratorNumeratorListResult,
      iBXRestDocumentgeneratorNumeratorListResult,
      iBXRestPagination
    >([$documentgenerator, $numerator, $list], param, 'numerators')
  }

  /**
   * Изменяет нумератор
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/numerators/document-generator-numerator-update.html
   */
  update(param: iBXRestParamDocumentgeneratorNumeratorUpdate) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorNumeratorUpdateResult,
      iBXRestDocumentgeneratorNumeratorUpdateResult,
      iBXRestParamDocumentgeneratorNumeratorUpdate
    >([$documentgenerator, $numerator, $update], param)
  }
}

