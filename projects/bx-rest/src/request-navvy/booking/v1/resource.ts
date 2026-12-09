import { Navvy } from '../../../services/navvy'
import type {
  iBXRestBookingV1ResourceGetResult,
  iBXRestBookingV1ResourceListResult,
  iBXRestParamBookingV1ResourceAdd,
  iBXRestParamBookingV1ResourceDelete,
  iBXRestParamBookingV1ResourceList,
  iBXRestParamBookingV1ResourceUpdate
} from '../../../typification/rest/booking/v1/resource'
import { iBXRestParamBookingV1ResourceGet } from '../../../typification/rest/booking'
import { $add, $booking, $delete, $get, $list, $resource, $update, $v1 } from '../../../consts/part-name-methods'
import { BXRestNavvyBookingV1ResourceSlots } from './resource/slots'

export class BXRestNavvyBookingV1Resource  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Слоты ресурса (`booking.v1.resource.slots.*`).
   */
  public readonly slots = new BXRestNavvyBookingV1ResourceSlots()

  /**
   * Добавляет новый ресурс
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/booking-v1-resource-add.html
   */
  add(param: iBXRestParamBookingV1ResourceAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamBookingV1ResourceAdd
    >([$booking, $v1, $resource, $add], param)
  }

  /**
   * Удаляет ресурс
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/booking-v1-resource-delete.html
   */
  delete(param: iBXRestParamBookingV1ResourceDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1ResourceDelete
    >([$booking, $v1, $resource, $delete], param)
  }

  /**
   * Возвращает ресурс
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/booking-v1-resource-get.html
   */
  get(param: iBXRestParamBookingV1ResourceGet) {
    return this.Navvy.simple<
      iBXRestBookingV1ResourceGetResult,
      iBXRestBookingV1ResourceGetResult,
      iBXRestParamBookingV1ResourceGet
    >([$booking, $v1, $resource, $get], param)
  }

  /**
   * Возвращает список ресурсов
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/booking-v1-resource-list.html
   */
  list(param: iBXRestParamBookingV1ResourceList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestBookingV1ResourceListResult,
      iBXRestBookingV1ResourceListResult,
      iBXRestParamBookingV1ResourceList
    >([$booking, $v1, $resource, $list], param, 'resource')
  }

  /**
   * Обновляет ресурс
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/booking-v1-resource-update.html
   */
  update(param: iBXRestParamBookingV1ResourceUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1ResourceUpdate
    >([$booking, $v1, $resource, $update], param)
  }
}
