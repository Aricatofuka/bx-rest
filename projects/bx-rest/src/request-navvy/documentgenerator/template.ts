import { Navvy } from '../../services/navvy'
import type {
  iBXRestDocumentgeneratorTemplateAddResult,
  iBXRestDocumentgeneratorTemplateGetResult,
  iBXRestDocumentgeneratorTemplateListResult,
  iBXRestParamDocumentgeneratorTemplateAdd,
  iBXRestParamDocumentgeneratorTemplateDelete,
  iBXRestParamDocumentgeneratorTemplateList,
  iBXRestParamDocumentgeneratorTemplateUpdate
} from '../../typification/rest/documentgenerator/template'
import { $add, $delete, $documentgenerator, $get, $getFields, $list, $template, $update } from '../../consts/part-name-methods'

export class BXRestNavvyDocumentGeneratorTemplate  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Загружает новый шаблон документа
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/templates/document-generator-template-add.html
   */
  add(param: iBXRestParamDocumentgeneratorTemplateAdd) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorTemplateAddResult,
      iBXRestDocumentgeneratorTemplateAddResult,
      iBXRestParamDocumentgeneratorTemplateAdd
    >([$documentgenerator, $template, $add], param)
  }

  /**
   * Удаляет шаблон документа
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/templates/document-generator-template-delete.html
   */
  delete(param: iBXRestParamDocumentgeneratorTemplateDelete) {
    return this.Navvy.simple<
      null,
      null,
      iBXRestParamDocumentgeneratorTemplateDelete
    >([$documentgenerator, $template, $delete], param)
  }

  /**
   * Возвращает шаблон документа по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/templates/document-generator-template-get.html
   */
  get(param: iBXRestParamDocumentgeneratorTemplateDelete) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorTemplateGetResult,
      iBXRestDocumentgeneratorTemplateGetResult,
      iBXRestParamDocumentgeneratorTemplateDelete
    >([$documentgenerator, $template, $get], param)
  }

  /**
   * Возвращает карту полей шаблона
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/templates/document-generator-template-get.html
   */
  getFields(param: iBXRestParamDocumentgeneratorTemplateDelete) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorTemplateGetResult,
      iBXRestDocumentgeneratorTemplateGetResult,
      iBXRestParamDocumentgeneratorTemplateDelete
    >([$documentgenerator, $template, $getFields], param)
  }

  /**
   * Возвращает список шаблонов документов по фильтру
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/templates/document-generator-template-list.html
   */
  list(param: iBXRestParamDocumentgeneratorTemplateList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestDocumentgeneratorTemplateListResult,
      iBXRestDocumentgeneratorTemplateListResult,
      iBXRestParamDocumentgeneratorTemplateList
    >([$documentgenerator, $template, $list], param, 'templates')
  }

  /**
   * Обновляет существующий шаблон документа
   * @see https://apidocs.bitrix24.ru/api-reference/document-generator/templates/document-generator-template-update.html
   */
  update(param: iBXRestParamDocumentgeneratorTemplateUpdate) {
    return this.Navvy.simple<
      iBXRestDocumentgeneratorTemplateGetResult,
      iBXRestDocumentgeneratorTemplateGetResult,
      iBXRestParamDocumentgeneratorTemplateUpdate
    >([$documentgenerator, $template, $update], param)
  }
}

