import { Navvy } from '../../../services/navvy'
import type {
  iBXRestCatalogUserfieldDocumentListResult,
  iBXRestCatalogUserfieldDocumentUpdateResult,
  iBXRestParamCatalogUserfieldDocumentUpdate
} from '../../../typification/rest/catalog/userfield/document'
import { iBXRestParamCatalogUserFieldDocumentList } from '../../../typification/rest/catalog'
import { $catalog, $document, $list, $update, $userfield } from '../../../consts/part-name-methods'

export class BXRestNavvyCatalogUserfieldDocument  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список пользовательских полей документов складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/userfield-document/catalog-userfield-document-list.html
   */
  public list(param: iBXRestParamCatalogUserFieldDocumentList) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogUserfieldDocumentListResult,
      iBXRestCatalogUserfieldDocumentListResult,
      iBXRestParamCatalogUserFieldDocumentList
    >([$catalog, $userfield, $document, $list], param, 'documents')
  }
  /**
   * Обновляет пользовательское поле документа складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/userfield-document/catalog-userfield-document-update.html
   */
  public update(param: iBXRestParamCatalogUserfieldDocumentUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogUserfieldDocumentUpdateResult,
      iBXRestCatalogUserfieldDocumentUpdateResult,
      iBXRestParamCatalogUserfieldDocumentUpdate
    >([$catalog, $userfield, $document, $update], param)
  }
}
