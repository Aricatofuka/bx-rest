import { Navvy } from '../../services/navvy'
import { iBXRestGenericObject, iBXRestGenericParams } from '../../typification/rest/common'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsExact, $list, $order, $sale, $update } from '../../consts/part-name-methods'

export class BXRestNavvySaleOrder  {
  private readonly Navvy = new Navvy()

  /**
   * Добавляет заказ
   */
  public add(param: iBXRestGenericParams = {}) {
    return this.Navvy.simple<
      iBXRestGenericObject,
      iBXRestGenericObject,
      iBXRestGenericParams
    >([$sale, $order, $add], param)
  }
  /**
   * Удаляет заказ
   */
  public delete(param: iBXRestGenericParams = {}) {
    return this.Navvy.simple<
      iBXRestGenericObject,
      iBXRestGenericObject,
      iBXRestGenericParams
    >([$sale, $order, $delete], param)
  }
  /**
   * Возвращает заказ по идентификатору
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestGenericObject,
      iBXRestGenericObject,
      iBXRestParamSaleGet
    >([$sale, $order, $get], param)
  }
  /**
   * Возвращает описание полей заказа
   */
  public getFields(param: iBXRestGenericParams = {}) {
    return this.Navvy.simple<
      iBXRestGenericObject,
      iBXRestGenericObject,
      iBXRestGenericParams
    >([$sale, $order, $getFieldsExact], param)
  }
  /**
   * Возвращает список заказов
   */
  public list(param: iBXRestGenericParams = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestGenericObject,
      iBXRestGenericObject,
      iBXRestGenericParams
    >([$sale, $order, $list], param, 'orders')
  }
  /**
   * Обновляет заказ
   */
  public update(param: iBXRestGenericParams = {}) {
    return this.Navvy.simple<
      iBXRestGenericObject,
      iBXRestGenericObject,
      iBXRestGenericParams
    >([$sale, $order, $update], param)
  }
}

