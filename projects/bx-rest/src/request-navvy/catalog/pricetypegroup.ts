import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogPriceTypeGroupAddResult,
  iBXRestCatalogPriceTypeGroupGetFieldsResult,
  iBXRestCatalogPriceTypeGroupListResult,
  iBXRestParamCatalogPriceTypeGroupAdd,
  iBXRestParamCatalogPriceTypeGroupList
} from '../../typification/rest/catalog/pricetypegroup'
import type { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $getFieldsExact, $list, $priceTypeGroup } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogPriceTypeGroup  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Привязывает тип цены к группе покупателей
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/price-type-group/catalog-price-type-group-add.html
   */
  public add(param: iBXRestParamCatalogPriceTypeGroupAdd) {
    return this.Navvy.simple<
      iBXRestCatalogPriceTypeGroupAddResult,
      iBXRestCatalogPriceTypeGroupAddResult,
      iBXRestParamCatalogPriceTypeGroupAdd
    >([$catalog, $priceTypeGroup, $add], param)
  }
  /**
   * Удаляет привязку типа цены к группе покупателей
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/price-type-group/catalog-price-type-group-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $priceTypeGroup, $delete], param)
  }
  /**
   * Возвращает описание полей привязки типа цены к группе
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/price-type-group/catalog-price-type-group-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogPriceTypeGroupGetFieldsResult>([$catalog, $priceTypeGroup, $getFieldsExact])
  }
  /**
   * Возвращает список привязок типов цен к группам покупателей
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/price-type/price-type-group/catalog-price-type-group-list.html
   */
  public list(param: iBXRestParamCatalogPriceTypeGroupList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogPriceTypeGroupListResult,
      iBXRestCatalogPriceTypeGroupListResult,
      iBXRestParamCatalogPriceTypeGroupList
    >([$catalog, $priceTypeGroup, $list], param, 'priceTypeGroups')
  }
}

