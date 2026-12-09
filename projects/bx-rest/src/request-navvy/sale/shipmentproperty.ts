import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleShipmentPropertyAdd,
  iBXRestParamSaleShipmentPropertyGetFieldsByType,
  iBXRestParamSaleShipmentPropertyList,
  iBXRestParamSaleShipmentPropertyUpdate,
  iBXRestSaleShipmentPropertyAddResult,
  iBXRestSaleShipmentPropertyGetFieldsByTypeResult,
  iBXRestSaleShipmentPropertyGetResult,
  iBXRestSaleShipmentPropertyListResult
} from '../../typification/rest/sale/shipmentproperty'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsByType, $list, $sale, $shipmentProperty, $update } from '../../consts/part-name-methods'

export class BXRestNavvySaleShipmentProperty  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет свойство отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-property/sale-shipment-property-add.html
   */
  public add(param: iBXRestParamSaleShipmentPropertyAdd) {
    return this.Navvy.simple<
      iBXRestSaleShipmentPropertyAddResult,
      iBXRestSaleShipmentPropertyAddResult,
      iBXRestParamSaleShipmentPropertyAdd
    >([$sale, $shipmentProperty, $add], param)
  }
  /**
   * Удаляет свойство отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-property/sale-shipment-property-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $shipmentProperty, $delete], param)
  }
  /**
   * Возвращает свойство отгрузки по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-property/sale-shipment-property-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSaleShipmentPropertyGetResult,
      iBXRestSaleShipmentPropertyGetResult,
      iBXRestParamSaleGet
    >([$sale, $shipmentProperty, $get], param)
  }
  /**
   * Возвращает описание полей свойства отгрузки для указанного типа
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-property/sale-shipment-property-get-fields-by-type.html
   */
  public getFieldsByType(param: iBXRestParamSaleShipmentPropertyGetFieldsByType) {
    return this.Navvy.simple<
      iBXRestSaleShipmentPropertyGetFieldsByTypeResult,
      iBXRestSaleShipmentPropertyGetFieldsByTypeResult,
      iBXRestParamSaleShipmentPropertyGetFieldsByType
    >([$sale, $shipmentProperty, $getFieldsByType], param)
  }
  /**
   * Возвращает список свойств отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-property/sale-shipment-property-list.html
   */
  public list(param: iBXRestParamSaleShipmentPropertyList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSaleShipmentPropertyListResult,
      iBXRestSaleShipmentPropertyListResult,
      iBXRestParamSaleShipmentPropertyList
    >([$sale, $shipmentProperty, $list], param, 'properties')
  }
  /**
   * Обновляет свойство отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-property/sale-shipment-property-update.html
   */
  public update(param: iBXRestParamSaleShipmentPropertyUpdate) {
    return this.Navvy.simple<
      iBXRestSaleShipmentPropertyAddResult,
      iBXRestSaleShipmentPropertyAddResult,
      iBXRestParamSaleShipmentPropertyUpdate
    >([$sale, $shipmentProperty, $update], param)
  }
}
