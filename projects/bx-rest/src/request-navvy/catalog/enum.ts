import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogEnumGetRoundTypesResult,
  iBXRestCatalogEnumGetStoreDocumentTypesResult
} from '../../typification/rest/catalog/enum'
import { $catalog, $enum, $getRoundTypes, $getStoreDocumentTypes } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogEnum  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает справочник типов округления цен
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/enum/catalog-enum-get-round-types.html
   */
  public getRoundTypes() {
    return this.Navvy.simple<iBXRestCatalogEnumGetRoundTypesResult>([$catalog, $enum, $getRoundTypes])
  }
  /**
   * Возвращает справочник типов документов складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/enum/catalog-enum-get-store-document-types.html
   */
  public getStoreDocumentTypes() {
    return this.Navvy.simple<iBXRestCatalogEnumGetStoreDocumentTypesResult>([$catalog, $enum, $getStoreDocumentTypes])
  }
}

