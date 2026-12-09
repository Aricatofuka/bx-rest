import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSalePropertyRelationAdd,
  iBXRestParamSalePropertyRelationList,
  iBXRestSalePropertyRelationAddResult,
  iBXRestSalePropertyRelationGetFieldsResult,
  iBXRestSalePropertyRelationListResult
} from '../../typification/rest/sale/propertyrelation'
import { $add, $deleteByFilter, $getFieldsExact, $list, $propertyRelation, $sale } from '../../consts/part-name-methods'

export class BXRestNavvySalePropertyRelation  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет привязку свойства заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-relation/sale-property-relation-add.html
   */
  public add(param: iBXRestParamSalePropertyRelationAdd) {
    return this.Navvy.simple<
      iBXRestSalePropertyRelationAddResult,
      iBXRestSalePropertyRelationAddResult,
      iBXRestParamSalePropertyRelationAdd
    >([$sale, $propertyRelation, $add], param)
  }
  /**
   * Удаляет привязки свойства заказа по фильтру
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-relation/sale-property-relation-delete-by-filter.html
   */
  public deleteByFilter(param: iBXRestParamSalePropertyRelationAdd) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSalePropertyRelationAdd
    >([$sale, $propertyRelation, $deleteByFilter], param)
  }
  /**
   * Возвращает описание полей привязки свойства заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-relation/sale-property-relation-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSalePropertyRelationGetFieldsResult>([$sale, $propertyRelation, $getFieldsExact])
  }
  /**
   * Возвращает список привязок свойств заказа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/property-relation/sale-property-relation-list.html
   */
  public list(param: iBXRestParamSalePropertyRelationList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSalePropertyRelationListResult,
      iBXRestSalePropertyRelationListResult,
      iBXRestParamSalePropertyRelationList
    >([$sale, $propertyRelation, $list], param, 'propertyRelations')
  }
}

