import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestBookingV1ResourceSlotsListResult,
  iBXRestParamBookingV1ResourceSlotsSet,
  iBXRestParamBookingV1ResourceSlotsUnset
} from '../../../../typification/rest/booking/v1/resource/slots'
import { iBXRestParamBookingV1ResourceSlotsList } from '../../../../typification/rest/booking'
import { $booking, $list, $resource, $set, $slots, $unset, $v1 } from '../../../../consts/part-name-methods'

export class BXRestNavvyBookingV1ResourceSlots  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает настройку слотов для ресурса
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/slots/booking-v1-resource-slots-list.html
   */
  list(param: iBXRestParamBookingV1ResourceSlotsList) {
    return this.Navvy.simple<
      iBXRestBookingV1ResourceSlotsListResult,
      iBXRestBookingV1ResourceSlotsListResult,
      iBXRestParamBookingV1ResourceSlotsList
    >([$booking, $v1, $resource, $slots, $list], param)
  }

  /**
   * Устанавливает слоты для ресурса
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/slots/booking-v1-resource-slots-set.html
   */
  set(param: iBXRestParamBookingV1ResourceSlotsSet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1ResourceSlotsSet
    >([$booking, $v1, $resource, $slots, $set], param)
  }

  /**
   * Удаляет слоты для ресурса
   * @see https://apidocs.bitrix24.ru/api-reference/booking/resource/slots/booking-v1-resource-slots-unset.html
   */
  unset(param: iBXRestParamBookingV1ResourceSlotsUnset) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1ResourceSlotsUnset
    >([$booking, $v1, $resource, $slots, $unset], param)
  }
}
