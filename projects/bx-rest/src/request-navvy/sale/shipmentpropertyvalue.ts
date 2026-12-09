import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleShipmentPropertyValueList,
  iBXRestParamSaleShipmentPropertyValueModify,
  iBXRestSaleShipmentPropertyValueGetFieldsResult,
  iBXRestSaleShipmentPropertyValueGetResult,
  iBXRestSaleShipmentPropertyValueListResult,
  iBXRestSaleShipmentPropertyValueModifyResult
} from '../../typification/rest/sale/shipmentpropertyvalue'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $delete, $get, $getFieldsExact, $list, $modify, $sale, $shipmentPropertyValue } from '../../consts/part-name-methods'

export class BXRestNavvySaleShipmentPropertyValue  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Удаляет значение свойства отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-property-value/sale-shipment-propertyvalue-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $shipmentPropertyValue, $delete], param)
  }
  /**
   * Возвращает значение свойства отгрузки по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-property-value/sale-shipment-property-value-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSaleShipmentPropertyValueGetResult,
      iBXRestSaleShipmentPropertyValueGetResult,
      iBXRestParamSaleGet
    >([$sale, $shipmentPropertyValue, $get], param)
  }
  /**
   * Возвращает описание полей значения свойства отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-property-value/sale-shipment-property-value-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSaleShipmentPropertyValueGetFieldsResult>(
      [$sale, $shipmentPropertyValue, $getFieldsExact]
    )
  }
  /**
   * Возвращает список значений свойств отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-property-value/sale-shipment-property-value-list.html
   */
  public list(param: iBXRestParamSaleShipmentPropertyValueList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSaleShipmentPropertyValueListResult,
      iBXRestSaleShipmentPropertyValueListResult,
      iBXRestParamSaleShipmentPropertyValueList
    >([$sale, $shipmentPropertyValue, $list], param, 'propertyValues')
  }
  /**
   * Устанавливает или изменяет значение свойства отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-property-value/sale-shipment-property-value-modify.html
   */
  public modify(param: iBXRestParamSaleShipmentPropertyValueModify) {
    return this.Navvy.simple<
      iBXRestSaleShipmentPropertyValueModifyResult,
      iBXRestSaleShipmentPropertyValueModifyResult,
      iBXRestParamSaleShipmentPropertyValueModify
    >([$sale, $shipmentPropertyValue, $modify], param)
  }
}
