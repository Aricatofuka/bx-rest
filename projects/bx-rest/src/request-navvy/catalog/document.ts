import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogDocumentAddResult,
  iBXRestCatalogDocumentGetFieldsResult,
  iBXRestCatalogDocumentListResult,
  iBXRestCatalogDocumentUpdateResult,
  iBXRestParamCatalogDocumentAdd,
  iBXRestParamCatalogDocumentCancelList,
  iBXRestParamCatalogDocumentList,
  iBXRestParamCatalogDocumentUpdate
} from '../../typification/rest/catalog/document'
import type { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $cancel, $cancelList, $catalog, $conduct, $conductList, $delete, $deleteList, $document, $getFieldsExact, $list, $update } from '../../consts/part-name-methods'
import { BXRestNavvyCatalogDocumentElement } from './document/element'
import { BXRestNavvyCatalogDocumentMode } from './document/mode'

export class BXRestNavvyCatalogDocument  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Товарные позиции документа учёта (`catalog.document.element.*`).
   */
  public readonly element = new BXRestNavvyCatalogDocumentElement()
  /**
   * Режим работы с документами учёта (`catalog.document.mode.*`).
   */
  public readonly mode = new BXRestNavvyCatalogDocumentMode()
  /**
   * Создаёт документ складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/catalog-document-add.html
   */
  public add(param: iBXRestParamCatalogDocumentAdd) {
    return this.Navvy.simple<
      iBXRestCatalogDocumentAddResult,
      iBXRestCatalogDocumentAddResult,
      iBXRestParamCatalogDocumentAdd
    >([$catalog, $document, $add], param)
  }
  /**
   * Отменяет проведение документа складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/catalog-document-cancel.html
   */
  public cancel(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $document, $cancel], param)
  }
  /**
   * Отменяет проведение нескольких документов складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/catalog-document-cancel-list.html
   */
  public cancelList(param: iBXRestParamCatalogDocumentCancelList) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogDocumentCancelList
    >([$catalog, $document, $cancelList], param)
  }
  /**
   * Проводит документ складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/catalog-document-conduct.html
   */
  public conduct(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $document, $conduct], param)
  }
  /**
   * Проводит несколько документов складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/catalog-document-conduct-list.html
   */
  public conductList(param: iBXRestParamCatalogDocumentCancelList) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogDocumentCancelList
    >([$catalog, $document, $conductList], param)
  }
  /**
   * Удаляет документ складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/catalog-document-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $document, $delete], param)
  }
  /**
   * Удаляет несколько документов складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/catalog-document-delete-list.html
   */
  public deleteList(param: iBXRestParamCatalogDocumentCancelList) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogDocumentCancelList
    >([$catalog, $document, $deleteList], param)
  }
  /**
   * Возвращает описание полей документа складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/catalog-document-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogDocumentGetFieldsResult>([$catalog, $document, $getFieldsExact])
  }
  /**
   * Возвращает список документов складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/catalog-document-list.html
   */
  public list(param: iBXRestParamCatalogDocumentList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogDocumentListResult,
      iBXRestCatalogDocumentListResult,
      iBXRestParamCatalogDocumentList
    >([$catalog, $document, $list], param, 'documents')
  }
  /**
   * Обновляет документ складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/catalog-document-update.html
   */
  public update(param: iBXRestParamCatalogDocumentUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogDocumentUpdateResult,
      iBXRestCatalogDocumentUpdateResult,
      iBXRestParamCatalogDocumentUpdate
    >([$catalog, $document, $update], param)
  }
}

