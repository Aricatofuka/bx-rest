import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestParamSaleDeliveryExtraServiceAdd,
  iBXRestParamSaleDeliveryExtraServiceDelete,
  iBXRestParamSaleDeliveryExtraServiceUpdate,
  iBXRestSaleDeliveryExtraServiceGetResult
} from '../../../../typification/rest/sale/delivery/extra/service'
import { iBXRestParamSaleDeliveryExtraServiceGet } from '../../../../typification/rest/sale'
import { $add, $delete, $delivery, $extra, $get, $sale, $service, $update } from '../../../../consts/part-name-methods'

export class BXRestNavvySaleDeliveryExtraService  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет дополнительную услугу службы доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/extra-service/sale-delivery-extra-service-add.html
   */
  public add(param: iBXRestParamSaleDeliveryExtraServiceAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamSaleDeliveryExtraServiceAdd
    >([$sale, $delivery, $extra, $service, $add], param)
  }
  /**
   * Удаляет дополнительную услугу службы доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/extra-service/sale-delivery-extra-service-delete.html
   */
  public delete(param: iBXRestParamSaleDeliveryExtraServiceDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleDeliveryExtraServiceDelete
    >([$sale, $delivery, $extra, $service, $delete], param)
  }
  /**
   * Возвращает дополнительную услугу службы доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/extra-service/sale-delivery-extra-service-get.html
   */
  public get(param: iBXRestParamSaleDeliveryExtraServiceGet) {
    return this.Navvy.simple<
      iBXRestSaleDeliveryExtraServiceGetResult,
      iBXRestSaleDeliveryExtraServiceGetResult,
      iBXRestParamSaleDeliveryExtraServiceGet
    >([$sale, $delivery, $extra, $service, $get], param)
  }
  /**
   * Обновляет дополнительную услугу службы доставки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/delivery/extra-service/sale-delivery-extra-service-update.html
   */
  public update(param: iBXRestParamSaleDeliveryExtraServiceUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleDeliveryExtraServiceUpdate
    >([$sale, $delivery, $extra, $service, $update], param)
  }
}
