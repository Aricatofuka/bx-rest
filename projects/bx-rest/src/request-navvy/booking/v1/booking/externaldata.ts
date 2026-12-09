import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestBookingV1BookingExternalDataListResult,
  iBXRestParamBookingV1BookingExternalDataSet,
  iBXRestParamBookingV1BookingExternalDataUnset
} from '../../../../typification/rest/booking/v1/booking/externaldata'
import { iBXRestParamBookingV1BookingExternalDataList } from '../../../../typification/rest/booking'
import { $booking, $externaldata, $list, $set, $unset, $v1 } from '../../../../consts/part-name-methods'

export class BXRestNavvyBookingV1BookingExternalData  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает связи бронирования с внешними системами
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking/external-data/booking-v1-booking-externaldata-list.html
   */
  list(param: iBXRestParamBookingV1BookingExternalDataList) {
    return this.Navvy.simple<
      iBXRestBookingV1BookingExternalDataListResult,
      iBXRestBookingV1BookingExternalDataListResult,
      iBXRestParamBookingV1BookingExternalDataList
    >([$booking, $v1, $booking, $externaldata, $list], param)
  }

  /**
   * Устанавливает связи для бронирования с внешними системами
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking/external-data/booking-v1-booking-externaldata-set.html
   */
  set(param: iBXRestParamBookingV1BookingExternalDataSet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1BookingExternalDataSet
    >([$booking, $v1, $booking, $externaldata, $set], param)
  }

  /**
   * Удаляет связи для бронирования с внешними системами
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking/external-data/booking-v1-booking-externaldata-unset.html
   */
  unset(param: iBXRestParamBookingV1BookingExternalDataUnset) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1BookingExternalDataUnset
    >([$booking, $v1, $booking, $externaldata, $unset], param)
  }
}
