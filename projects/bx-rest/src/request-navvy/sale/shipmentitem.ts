import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamSaleShipmentItemAdd,
  iBXRestParamSaleShipmentItemList,
  iBXRestParamSaleShipmentItemUpdate,
  iBXRestSaleShipmentItemAddResult,
  iBXRestSaleShipmentItemGetFieldsResult,
  iBXRestSaleShipmentItemGetResult,
  iBXRestSaleShipmentItemListResult
} from '../../typification/rest/sale/shipmentitem'
import { iBXRestParamSaleGet } from '../../typification/rest/sale'
import { $add, $delete, $get, $getFieldsExact, $list, $sale, $shipmentItem, $update } from '../../consts/part-name-methods'

export class BXRestNavvySaleShipmentItem  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет товарную позицию отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-item/sale-shipment-item-add.html
   */
  public add(param: iBXRestParamSaleShipmentItemAdd) {
    return this.Navvy.simple<
      iBXRestSaleShipmentItemAddResult,
      iBXRestSaleShipmentItemAddResult,
      iBXRestParamSaleShipmentItemAdd
    >([$sale, $shipmentItem, $add], param)
  }
  /**
   * Удаляет товарную позицию отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-item/sale-shipment-item-delete.html
   */
  public delete(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSaleGet
    >([$sale, $shipmentItem, $delete], param)
  }
  /**
   * Возвращает товарную позицию отгрузки по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-item/sale-shipment-item-get.html
   */
  public get(param: iBXRestParamSaleGet) {
    return this.Navvy.simple<
      iBXRestSaleShipmentItemGetResult,
      iBXRestSaleShipmentItemGetResult,
      iBXRestParamSaleGet
    >([$sale, $shipmentItem, $get], param)
  }
  /**
   * Возвращает описание полей товарной позиции отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-item/sale-shipment-item-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestSaleShipmentItemGetFieldsResult>([$sale, $shipmentItem, $getFieldsExact])
  }
  /**
   * Возвращает список товарных позиций отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-item/sale-shipment-item-list.html
   */
  public list(param: iBXRestParamSaleShipmentItemList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestSaleShipmentItemListResult,
      iBXRestSaleShipmentItemListResult,
      iBXRestParamSaleShipmentItemList
    >([$sale, $shipmentItem, $list], param, 'shipmentItems')
  }
  /**
   * Обновляет товарную позицию отгрузки
   * @see https://apidocs.bitrix24.ru/api-reference/sale/shipment-item/sale-shipment-item-update.html
   */
  public update(param: iBXRestParamSaleShipmentItemUpdate) {
    return this.Navvy.simple<
      iBXRestSaleShipmentItemGetResult,
      iBXRestSaleShipmentItemGetResult,
      iBXRestParamSaleShipmentItemUpdate
    >([$sale, $shipmentItem, $update], param)
  }
}

