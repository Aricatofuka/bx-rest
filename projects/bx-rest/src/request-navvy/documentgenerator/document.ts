import { Navvy } from '../../services/navvy'
import type {
  iBXRestDocumentgeneratorDocumentAddResult,
  iBXRestDocumentgeneratorDocumentEnablepublicurlResult,
  iBXRestDocumentgeneratorDocumentGetResult,
  iBXRestDocumentgeneratorDocumentListResult,
  iBXRestDocumentgeneratorDocumentUpdateResult,
  iBXRestParamDocumentgeneratorDocumentAdd,
  iBXRestParamDocumentgeneratorDocumentDelete,
  iBXRestParamDocumentgeneratorDocumentEnablepublicurl,
  iBXRestParamDocumentgeneratorDocumentList,
  iBXRestParamDocumentgeneratorDocumentUpdate
} from '../../typification/rest/documentgenerator/document'
import { $add, $delete, $document, $documentgenerator, $enablepublicurl, $get, $getFields, $list, $update } from '../../consts/part-name-methods'

export class BXRestNavvyDocumentGeneratorDocument  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Создаёт новый документ на основании шаблона
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/document-generator-document-add.html
   */
  add(param: iBXRestParamDocumentgeneratorDocumentAdd) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorDocumentAddResult,
      iBXRestDocumentgeneratorDocumentAddResult,
      iBXRestParamDocumentgeneratorDocumentAdd
    >([$documentgenerator, $document, $add], param)
  }

  /**
   * Удаляет документ
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/document-generator-document-delete.html
   */
  delete(param: iBXRestParamDocumentgeneratorDocumentDelete) {
    return this.Navvy.simple<
      null,
      null,
      iBXRestParamDocumentgeneratorDocumentDelete
    >([$documentgenerator, $document, $delete], param)
  }

  /**
   * Включает или выключает публичную ссылку на документ
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/document-generator-document-enable-public-url.html
   */
  enablePublicUrl(param: iBXRestParamDocumentgeneratorDocumentEnablepublicurl) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorDocumentEnablepublicurlResult,
      iBXRestDocumentgeneratorDocumentEnablepublicurlResult,
      iBXRestParamDocumentgeneratorDocumentEnablepublicurl
    >([$documentgenerator, $document, $enablepublicurl], param)
  }

  /**
   * Возвращает документ по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/document-generator-document-get.html
   */
  get(param: iBXRestParamDocumentgeneratorDocumentDelete) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorDocumentGetResult,
      iBXRestDocumentgeneratorDocumentGetResult,
      iBXRestParamDocumentgeneratorDocumentDelete
    >([$documentgenerator, $document, $get], param)
  }

  /**
   * Возвращает список полей документа
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/document-generator-document-get.html
   */
  getFields(param: iBXRestParamDocumentgeneratorDocumentDelete) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorDocumentGetResult,
      iBXRestDocumentgeneratorDocumentGetResult,
      iBXRestParamDocumentgeneratorDocumentDelete
    >([$documentgenerator, $document, $getFields], param)
  }

  /**
   * Возвращает список документов
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/document-generator-document-list.html
   */
  list(param: iBXRestParamDocumentgeneratorDocumentList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestDocumentgeneratorDocumentListResult,
      iBXRestDocumentgeneratorDocumentListResult,
      iBXRestParamDocumentgeneratorDocumentList
    >([$documentgenerator, $document, $list], param, 'documents')
  }

  /**
   * Изменяет существующий документ
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/document-generator-document-update.html
   */
  update(param: iBXRestParamDocumentgeneratorDocumentUpdate) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorDocumentUpdateResult,
      iBXRestDocumentgeneratorDocumentUpdateResult,
      iBXRestParamDocumentgeneratorDocumentUpdate
    >([$documentgenerator, $document, $update], param)
  }
}

