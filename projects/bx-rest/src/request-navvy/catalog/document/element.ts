import { Navvy } from '../../../services/navvy'
import type {
  iBXRestCatalogDocumentElementAddResult,
  iBXRestCatalogDocumentElementGetFieldsResult,
  iBXRestCatalogDocumentElementListResult,
  iBXRestParamCatalogDocumentElementAdd,
  iBXRestParamCatalogDocumentElementList,
  iBXRestParamCatalogDocumentElementUpdate
} from '../../../typification/rest/catalog/document/element'
import type { iBXRestParamCatalogGet } from '../../../typification/rest/catalog'
import { $add, $catalog, $delete, $document, $element, $getFieldsExact, $list, $update } from '../../../consts/part-name-methods'

export class BXRestNavvyCatalogDocumentElement  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет товарную позицию в документ складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/document-element/catalog-document-element-add.html
   */
  public add(param: iBXRestParamCatalogDocumentElementAdd) {
    return this.Navvy.simple<
      iBXRestCatalogDocumentElementAddResult,
      iBXRestCatalogDocumentElementAddResult,
      iBXRestParamCatalogDocumentElementAdd
    >([$catalog, $document, $element, $add], param)
  }
  /**
   * Удаляет товарную позицию документа складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/document-element/catalog-document-element-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $document, $element, $delete], param)
  }
  /**
   * Возвращает описание полей товарной позиции документа
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/document-element/catalog-document-element-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogDocumentElementGetFieldsResult>(
      [$catalog, $document, $element, $getFieldsExact]
    )
  }
  /**
   * Возвращает список товарных позиций документа складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/document-element/catalog-document-element-list.html
   */
  public list(param: iBXRestParamCatalogDocumentElementList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogDocumentElementListResult,
      iBXRestCatalogDocumentElementListResult,
      iBXRestParamCatalogDocumentElementList
    >([$catalog, $document, $element, $list], param, 'documentElements')
  }
  /**
   * Обновляет товарную позицию документа складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/document-element/catalog-document-element-update.html
   */
  public update(param: iBXRestParamCatalogDocumentElementUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogDocumentElementAddResult,
      iBXRestCatalogDocumentElementAddResult,
      iBXRestParamCatalogDocumentElementUpdate
    >([$catalog, $document, $element, $update], param)
  }
}

