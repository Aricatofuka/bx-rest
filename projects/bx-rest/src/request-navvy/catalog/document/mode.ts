import { Navvy } from '../../../services/navvy'
import { $catalog, $document, $mode, $status } from '../../../consts/part-name-methods'

export class BXRestNavvyCatalogDocumentMode  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает или устанавливает режим работы с документами складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/document/catalog-document-mode-status.html
   */
  public status() {
    return this.Navvy.simple<string>([$catalog, $document, $mode, $status])
  }
}

