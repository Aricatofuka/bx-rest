import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleShipmentAdd,
  iBXRestParamSaleShipmentList,
  iBXRestParamSaleShipmentUpdate,
  iBXRestSaleShipmentAddResult,
  iBXRestSaleShipmentGetFieldsResult,
  iBXRestSaleShipmentGetResult,
  iBXRestSaleShipmentListResult,
  iBXRestSaleShipmentUpdateResult
} from '../../typification/rest/sale/shipment'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsExact, $list, $sale, $shipment, $update } from '../../consts/part-name-methods'

export class BXRestNavvySaleShipment  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет отгрузку
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment/sale-shipment-add.html
   */
  public add(param: iBXRestParamSaleShipmentAdd) {
    return this.Navvy.simple<
      iBXRestSaleShipmentAddResult,
      iBXRestSaleShipmentAddResult,
      iBXRestParamSaleShipmentAdd
    >([$sale, $shipment, $add], param)
  }
  /**
   * Удаляет отгрузку
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment/sale-shipment-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $shipment, $delete], param)
  }
  /**
   * Возвращает отгрузку по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment/sale-shipment-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSaleShipmentGetResult,
      iBXRestSaleShipmentGetResult,
      iBXRestParamSaleGet
    >([$sale, $shipment, $get], param)
  }
  /**
   * Возвращает описание полей отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment/sale-shipment-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSaleShipmentGetFieldsResult>([$sale, $shipment, $getFieldsExact])
  }
  /**
   * Возвращает список отгрузок
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment/sale-shipment-list.html
   */
  public list(param: iBXRestParamSaleShipmentList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSaleShipmentListResult,
      iBXRestSaleShipmentListResult,
      iBXRestParamSaleShipmentList
    >([$sale, $shipment, $list], param, 'shipments')
  }
  /**
   * Обновляет отгрузку
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment/sale-shipment-update.html
   */
  public update(param: iBXRestParamSaleShipmentUpdate) {
    return this.Navvy.simple<
      iBXRestSaleShipmentUpdateResult,
      iBXRestSaleShipmentUpdateResult,
      iBXRestParamSaleShipmentUpdate
    >([$sale, $shipment, $update], param)
  }
}

