import { Navvy } from '../../services/navvy'
import { iBXRestGenericObject, iBXRestGenericParams } from '../../typification/rest/common'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsExact, $list, $payment, $sale, $update } from '../../consts/part-name-methods'

export class BXRestNavvySalePayment  {
  private readonly Navvy = new Navvy()

  /**
   * Добавляет оплату
   */
  public add(param: iBXRestGenericParams = {}) {
    return this.Navvy.simple<
      iBXRestGenericObject,
      iBXRestGenericObject,
      iBXRestGenericParams
    >([$sale, $payment, $add], param)
  }
  /**
   * Удаляет оплату
   */
  public delete(param: iBXRestGenericParams = {}) {
    return this.Navvy.simple<
      iBXRestGenericObject,
      iBXRestGenericObject,
      iBXRestGenericParams
    >([$sale, $payment, $delete], param)
  }
  /**
   * Возвращает оплату по идентификатору
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestGenericObject,
      iBXRestGenericObject,
      iBXRestParamSaleGet
    >([$sale, $payment, $get], param)
  }
  /**
   * Возвращает описание полей оплаты
   */
  public getFields(param: iBXRestGenericParams = {}) {
    return this.Navvy.simple<
      iBXRestGenericObject,
      iBXRestGenericObject,
      iBXRestGenericParams
    >([$sale, $payment, $getFieldsExact], param)
  }
  /**
   * Возвращает список оплат
   */
  public list(param: iBXRestGenericParams = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestGenericObject,
      iBXRestGenericObject,
      iBXRestGenericParams
    >([$sale, $payment, $list], param, 'payments')
  }
  /**
   * Обновляет оплату
   */
  public update(param: iBXRestGenericParams = {}) {
    return this.Navvy.simple<
      iBXRestGenericObject,
      iBXRestGenericObject,
      iBXRestGenericParams
    >([$sale, $payment, $update], param)
  }
}

