import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestBookingV1BookingClientListResult,
  iBXRestParamBookingV1BookingClientSet,
  iBXRestParamBookingV1BookingClientUnset
} from '../../../../typification/rest/booking/v1/booking/client'
import { iBXRestParamBookingV1BookingClientList } from '../../../../typification/rest/booking'
import { $booking, $client, $list, $set, $unset, $v1 } from '../../../../consts/part-name-methods'

export class BXRestNavvyBookingV1BookingClient  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список клиентов бронирования
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking/client/booking-v1-booking-client-list.html
   */
  list(param: iBXRestParamBookingV1BookingClientList) {
    return this.Navvy.simple<
      iBXRestBookingV1BookingClientListResult,
      iBXRestBookingV1BookingClientListResult,
      iBXRestParamBookingV1BookingClientList
    >([$booking, $v1, $booking, $client, $list], param)
  }

  /**
   * Добавляет клиентов к бронированию
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking/client/booking-v1-booking-client-set.html
   */
  set(param: iBXRestParamBookingV1BookingClientSet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1BookingClientSet
    >([$booking, $v1, $booking, $client, $set], param)
  }

  /**
   * Удаляет клиентов из бронирования
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking/client/booking-v1-booking-client-unset.html
   */
  unset(param: iBXRestParamBookingV1BookingClientUnset) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1BookingClientUnset
    >([$booking, $v1, $booking, $client, $unset], param)
  }
}
