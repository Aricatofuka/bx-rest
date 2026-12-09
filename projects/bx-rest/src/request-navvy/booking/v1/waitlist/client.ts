import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestBookingV1WaitlistClientListResult,
  iBXRestParamBookingV1WaitlistClientSet,
  iBXRestParamBookingV1WaitlistClientUnset
} from '../../../../typification/rest/booking/v1/waitlist/client'
import { iBXRestParamBookingV1WaitlistClientList } from '../../../../typification/rest/booking'
import { $booking, $client, $list, $set, $unset, $v1, $waitlist } from '../../../../consts/part-name-methods'

export class BXRestNavvyBookingV1WaitlistClient  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список клиентов записи в лист ожидания
   * @see https://apidocs.bitrix24.ru/api-reference/booking/waitlist/client/booking-v1-waitlist-client-list.html
   */
  list(param: iBXRestParamBookingV1WaitlistClientList) {
    return this.Navvy.simple<
      iBXRestBookingV1WaitlistClientListResult,
      iBXRestBookingV1WaitlistClientListResult,
      iBXRestParamBookingV1WaitlistClientList
    >([$booking, $v1, $waitlist, $client, $list], param)
  }

  /**
   * Добавляет клиентов к записи в лист ожидания
   * @see https://apidocs.bitrix24.ru/api-reference/booking/waitlist/client/booking-v1-waitlist-client-set.html
   */
  set(param: iBXRestParamBookingV1WaitlistClientSet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1WaitlistClientSet
    >([$booking, $v1, $waitlist, $client, $set], param)
  }

  /**
   * Удаляет клиентов из записи в лист ожидания
   * @see https://apidocs.bitrix24.ru/api-reference/booking/waitlist/client/booking-v1-waitlist-client-unset.html
   */
  unset(param: iBXRestParamBookingV1WaitlistClientUnset) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1WaitlistClientUnset
    >([$booking, $v1, $waitlist, $client, $unset], param)
  }
}
