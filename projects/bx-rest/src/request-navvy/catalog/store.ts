import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogStoreAddResult,
  iBXRestCatalogStoreGetFieldsResult,
  iBXRestCatalogStoreGetResult,
  iBXRestCatalogStoreListResult,
  iBXRestParamCatalogStoreAdd,
  iBXRestParamCatalogStoreList,
  iBXRestParamCatalogStoreUpdate
} from '../../typification/rest/catalog/store'
import type { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $get, $getFieldsExact, $list, $store, $update } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogStore  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет склад
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/store/catalog-store-add.html
   */
  public add(param: iBXRestParamCatalogStoreAdd) {
    return this.Navvy.simple<
      iBXRestCatalogStoreAddResult,
      iBXRestCatalogStoreAddResult,
      iBXRestParamCatalogStoreAdd
    >([$catalog, $store, $add], param)
  }
  /**
   * Удаляет склад
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/store/catalog-store-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $store, $delete], param)
  }
  /**
   * Возвращает склад по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/store/catalog-store-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogStoreGetResult,
      iBXRestCatalogStoreGetResult,
      iBXRestParamCatalogGet
    >([$catalog, $store, $get], param)
  }
  /**
   * Возвращает описание полей склада
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/store/catalog-store-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogStoreGetFieldsResult>([$catalog, $store, $getFieldsExact])
  }
  /**
   * Возвращает список складов
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/store/catalog-store-list.html
   */
  public list(param: iBXRestParamCatalogStoreList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogStoreListResult,
      iBXRestCatalogStoreListResult,
      iBXRestParamCatalogStoreList
    >([$catalog, $store, $list], param, 'stores')
  }
  /**
   * Обновляет склад
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/store/catalog-store-update.html
   */
  public update(param: iBXRestParamCatalogStoreUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogStoreAddResult,
      iBXRestCatalogStoreAddResult,
      iBXRestParamCatalogStoreUpdate
    >([$catalog, $store, $update], param)
  }
}

