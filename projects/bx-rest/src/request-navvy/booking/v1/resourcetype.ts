import { Navvy } from '../../../services/navvy'
import type {
  iBXRestBookingV1ResourcetypeAddResult,
  iBXRestBookingV1ResourcetypeGetResult,
  iBXRestBookingV1ResourcetypeListResult,
  iBXRestParamBookingV1ResourcetypeAdd,
  iBXRestParamBookingV1ResourcetypeList,
  iBXRestParamBookingV1ResourcetypeUpdate
} from '../../../typification/rest/booking/v1/resourcetype'
import { $add, $booking, $delete, $get, $list, $resourcetype, $update, $v1 } from '../../../consts/part-name-methods'

export class BXRestNavvyBookingV1ResourceType  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет новый тип ресурса
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/resource-type/booking-v1-resourcetype-add.html
   */
  add(param: iBXRestParamBookingV1ResourcetypeAdd) {
    return this.Navvy.simple<
      iBXRestBookingV1ResourcetypeAddResult,
      iBXRestBookingV1ResourcetypeAddResult,
      iBXRestParamBookingV1ResourcetypeAdd
    >([$booking, $v1, $resourcetype, $add], param)
  }

  /**
   * Удаляет тип ресурса
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/resource-type/booking-v1-resourcetype-delete.html
   */
  delete(param: iBXRestBookingV1ResourcetypeAddResult) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestBookingV1ResourcetypeAddResult
    >([$booking, $v1, $resourcetype, $delete], param)
  }

  /**
   * Возвращает тип ресурса
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/resource-type/booking-v1-resourcetype-get.html
   */
  get(param: iBXRestBookingV1ResourcetypeAddResult) {
    return this.Navvy.simple<
      iBXRestBookingV1ResourcetypeGetResult,
      iBXRestBookingV1ResourcetypeGetResult,
      iBXRestBookingV1ResourcetypeAddResult
    >([$booking, $v1, $resourcetype, $get], param)
  }

  /**
   * Возвращает список типов ресурсов
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/resource-type/booking-v1-resourcetype-list.html
   */
  list(param: iBXRestParamBookingV1ResourcetypeList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestBookingV1ResourcetypeListResult,
      iBXRestBookingV1ResourcetypeListResult,
      iBXRestParamBookingV1ResourcetypeList
    >([$booking, $v1, $resourcetype, $list], param, 'resourceType')
  }

  /**
   * Обновляет тип ресурса
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/resource-type/booking-v1-resourcetype-update.html
   */
  update(param: iBXRestParamBookingV1ResourcetypeUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1ResourcetypeUpdate
    >([$booking, $v1, $resourcetype, $update], param)
  }
}

