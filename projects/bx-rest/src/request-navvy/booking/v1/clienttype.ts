import { Navvy } from '../../../services/navvy'
import type { iBXRestBookingV1ClienttypeListResult } from '../../../typification/rest/booking/v1/clienttype'
import { $booking, $clienttype, $list, $v1 } from '../../../consts/part-name-methods'

export class BXRestNavvyBookingV1ClientType  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список типов клиентов
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking-v1-clienttype-list.html
   */
  list() {
    return this.Navvy.simple<iBXRestBookingV1ClienttypeListResult>([$booking, $v1, $clienttype, $list])
  }
}

