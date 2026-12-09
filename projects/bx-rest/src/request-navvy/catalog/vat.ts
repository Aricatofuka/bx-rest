import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogVatAddResult,
  iBXRestCatalogVatGetFieldsResult,
  iBXRestCatalogVatGetResult,
  iBXRestCatalogVatListResult,
  iBXRestCatalogVatUpdateResult,
  iBXRestParamCatalogVatAdd,
  iBXRestParamCatalogVatList,
  iBXRestParamCatalogVatUpdate
} from '../../typification/rest/catalog/vat'
import type { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $get, $getFieldsExact, $list, $update, $vat } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogVat  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет ставку НДС
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/vat/catalog-vat-add.html
   */
  public add(param: iBXRestParamCatalogVatAdd) {
    return this.Navvy.simple<
      iBXRestCatalogVatAddResult,
      iBXRestCatalogVatAddResult,
      iBXRestParamCatalogVatAdd
    >([$catalog, $vat, $add], param)
  }
  /**
   * Удаляет ставку НДС
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/vat/catalog-vat-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $vat, $delete], param)
  }
  /**
   * Возвращает ставку НДС по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/vat/catalog-vat-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogVatGetResult,
      iBXRestCatalogVatGetResult,
      iBXRestParamCatalogGet
    >([$catalog, $vat, $get], param)
  }
  /**
   * Возвращает описание полей ставки НДС
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/vat/catalog-vat-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogVatGetFieldsResult>([$catalog, $vat, $getFieldsExact])
  }
  /**
   * Возвращает список ставок НДС
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/vat/catalog-vat-list.html
   */
  public list(param: iBXRestParamCatalogVatList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogVatListResult,
      iBXRestCatalogVatListResult,
      iBXRestParamCatalogVatList
    >([$catalog, $vat, $list], param, 'vats')
  }
  /**
   * Обновляет ставку НДС
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/vat/catalog-vat-update.html
   */
  public update(param: iBXRestParamCatalogVatUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogVatUpdateResult,
      iBXRestCatalogVatUpdateResult,
      iBXRestParamCatalogVatUpdate
    >([$catalog, $vat, $update], param)
  }
}

