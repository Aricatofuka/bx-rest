import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleBusinessValuePersonDomainAdd,
  iBXRestParamSaleBusinessValuePersonDomainList,
  iBXRestSaleBusinessValuePersonDomainAddResult,
  iBXRestSaleBusinessValuePersonDomainGetFieldsResult,
  iBXRestSaleBusinessValuePersonDomainListResult
} from '../../typification/rest/sale/businessvaluepersondomain'
import { $add, $businessValuePersonDomain, $deleteByFilter, $getFieldsExact, $list, $sale } from '../../consts/part-name-methods'

export class BXRestNavvySaleBusinessValuePersonDomain  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет соответствие типа плательщика и типа пользовательского поля
   * @see https://apidocs.bitrix24.ru/api-reference/sale/business-value-person-domain/sale-business-value-person-domain-add.html
   */
  public add(param: iBXRestParamSaleBusinessValuePersonDomainAdd) {
    return this.Navvy.simple<
      iBXRestSaleBusinessValuePersonDomainAddResult,
      iBXRestSaleBusinessValuePersonDomainAddResult,
      iBXRestParamSaleBusinessValuePersonDomainAdd
    >([$sale, $businessValuePersonDomain, $add], param)
  }
  /**
   * Удаляет соответствия типа плательщика по фильтру
   * @see https://apidocs.bitrix24.ru/api-reference/sale/business-value-person-domain/sale-business-value-person-domain-delete-by-filter.html
   */
  public deleteByFilter(param: iBXRestParamSaleBusinessValuePersonDomainAdd) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleBusinessValuePersonDomainAdd
    >([
    $sale, $businessValuePersonDomain, $deleteByFilter
  ], param)
  }
  /**
   * Возвращает описание полей соответствия типа плательщика
   * @see https://apidocs.bitrix24.ru/api-reference/sale/business-value-person-domain/sale-business-value-person-domain-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSaleBusinessValuePersonDomainGetFieldsResult>(
      [$sale, $businessValuePersonDomain, $getFieldsExact]
    )
  }
  /**
   * Возвращает список соответствий типов плательщиков
   * @see https://apidocs.bitrix24.ru/api-reference/sale/business-value-person-domain/sale-business-value-person-domain-list.html
   */
  public list(param: iBXRestParamSaleBusinessValuePersonDomainList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSaleBusinessValuePersonDomainListResult,
      iBXRestSaleBusinessValuePersonDomainListResult,
      iBXRestParamSaleBusinessValuePersonDomainList
    >([$sale, $businessValuePersonDomain, $list], param, 'businessValuePersonDomains')
  }
}

