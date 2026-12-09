import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogDocumentcontractorAddResult,
  iBXRestCatalogDocumentcontractorGetFieldsResult,
  iBXRestCatalogDocumentcontractorListResult,
  iBXRestParamCatalogDocumentcontractorAdd,
  iBXRestParamCatalogDocumentcontractorList
} from '../../typification/rest/catalog/documentcontractor'
import type { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $documentcontractor, $getFieldsExact, $list } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogDocumentContractor  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет поставщика в документ складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/documentcontractor/catalog-documentcontractor-add.html
   */
  public add(param: iBXRestParamCatalogDocumentcontractorAdd) {
    return this.Navvy.simple<
      iBXRestCatalogDocumentcontractorAddResult,
      iBXRestCatalogDocumentcontractorAddResult,
      iBXRestParamCatalogDocumentcontractorAdd
    >([$catalog, $documentcontractor, $add], param)
  }
  /**
   * Удаляет поставщика из документа складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/documentcontractor/catalog-documentcontractor-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $documentcontractor, $delete], param)
  }
  /**
   * Возвращает описание полей поставщика документа
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/documentcontractor/catalog-documentcontractor-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogDocumentcontractorGetFieldsResult>(
      [$catalog, $documentcontractor, $getFieldsExact]
    )
  }
  /**
   * Возвращает список поставщиков документов складского учёта
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/documentcontractor/catalog-documentcontractor-list.html
   */
  public list(param: iBXRestParamCatalogDocumentcontractorList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogDocumentcontractorListResult,
      iBXRestCatalogDocumentcontractorListResult,
      iBXRestParamCatalogDocumentcontractorList
    >([$catalog, $documentcontractor, $list], param, 'documentContractor')
  }
}

