import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleBasketPropertiesAdd,
  iBXRestParamSaleBasketPropertiesList,
  iBXRestParamSaleBasketPropertiesUpdate,
  iBXRestSaleBasketPropertiesAddResult,
  iBXRestSaleBasketPropertiesGetFieldsResult,
  iBXRestSaleBasketPropertiesGetResult,
  iBXRestSaleBasketPropertiesListResult
} from '../../typification/rest/sale/basketproperties'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $basketProperties, $delete, $get, $getFieldsExact, $list, $sale, $update } from '../../consts/part-name-methods'

export class BXRestNavvySaleBasketProperties  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет свойство элемента корзины
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-properties/sale-basket-properties-add.html
   */
  public add(param: iBXRestParamSaleBasketPropertiesAdd) {
    return this.Navvy.simple<
      iBXRestSaleBasketPropertiesAddResult,
      iBXRestSaleBasketPropertiesAddResult,
      iBXRestParamSaleBasketPropertiesAdd
    >([$sale, $basketProperties, $add], param)
  }
  /**
   * Удаляет свойство элемента корзины
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-properties/sale-basket-properties-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $basketProperties, $delete], param)
  }
  /**
   * Возвращает свойство элемента корзины по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-properties/sale-basket-properties-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSaleBasketPropertiesGetResult,
      iBXRestSaleBasketPropertiesGetResult,
      iBXRestParamSaleGet
    >([$sale, $basketProperties, $get], param)
  }
  /**
   * Возвращает описание полей свойства корзины
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-properties/sale-basket-properties-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSaleBasketPropertiesGetFieldsResult>([$sale, $basketProperties, $getFieldsExact])
  }
  /**
   * Возвращает список свойств элементов корзины
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-properties/sale-basket-properties-list.html
   */
  public list(param: iBXRestParamSaleBasketPropertiesList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSaleBasketPropertiesListResult,
      iBXRestSaleBasketPropertiesListResult,
      iBXRestParamSaleBasketPropertiesList
    >([$sale, $basketProperties, $list], param, 'basketProperties')
  }
  /**
   * Обновляет свойство элемента корзины
   * @see https://apidocs.bitrix24.ru/api-reference/sale/basket-properties/sale-basket-properties-update.html
   */
  public update(param: iBXRestParamSaleBasketPropertiesUpdate) {
    return this.Navvy.simple<
      iBXRestSaleBasketPropertiesGetResult,
      iBXRestSaleBasketPropertiesGetResult,
      iBXRestParamSaleBasketPropertiesUpdate
    >([$sale, $basketProperties, $update], param)
  }
}

