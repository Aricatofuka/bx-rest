import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSalePersonTypeAdd,
  iBXRestParamSalePersonTypeList,
  iBXRestParamSalePersonTypeUpdate,
  iBXRestSalePersonTypeAddResult,
  iBXRestSalePersonTypeGetFieldsResult,
  iBXRestSalePersonTypeGetResult,
  iBXRestSalePersonTypeListResult
} from '../../typification/rest/sale/persontype'
import type { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsExact, $list, $personType, $sale, $update } from '../../consts/part-name-methods'

export class BXRestNavvySalePersonType  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет тип плательщика
   * @see https://apidocs.bitrix24.ru/api-reference/sale/person-type/sale-person-type-add.html
   */
  public add(param: iBXRestParamSalePersonTypeAdd) {
    return this.Navvy.simple<
      iBXRestSalePersonTypeAddResult,
      iBXRestSalePersonTypeAddResult,
      iBXRestParamSalePersonTypeAdd
    >([$sale, $personType, $add], param)
  }
  /**
   * Удаляет тип плательщика
   * @see https://apidocs.bitrix24.ru/api-reference/sale/person-type/sale-person-type-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $personType, $delete], param)
  }
  /**
   * Возвращает тип плательщика по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/person-type/sale-person-type-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSalePersonTypeGetResult,
      iBXRestSalePersonTypeGetResult,
      iBXRestParamSaleGet
    >([$sale, $personType, $get], param)
  }
  /**
   * Возвращает описание полей типа плательщика
   * @see https://apidocs.bitrix24.ru/api-reference/sale/person-type/sale-person-type-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSalePersonTypeGetFieldsResult>([$sale, $personType, $getFieldsExact])
  }
  /**
   * Возвращает список типов плательщиков
   * @see https://apidocs.bitrix24.ru/api-reference/sale/person-type/sale-person-type-list.html
   */
  public list(param: iBXRestParamSalePersonTypeList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSalePersonTypeListResult,
      iBXRestSalePersonTypeListResult,
      iBXRestParamSalePersonTypeList
    >([$sale, $personType, $list], param, 'personTypes')
  }
  /**
   * Обновляет тип плательщика
   * @see https://apidocs.bitrix24.ru/api-reference/sale/person-type/sale-person-type-update.html
   */
  public update(param: iBXRestParamSalePersonTypeUpdate) {
    return this.Navvy.simple<
      iBXRestSalePersonTypeAddResult,
      iBXRestSalePersonTypeAddResult,
      iBXRestParamSalePersonTypeUpdate
    >([$sale, $personType, $update], param)
  }
}

