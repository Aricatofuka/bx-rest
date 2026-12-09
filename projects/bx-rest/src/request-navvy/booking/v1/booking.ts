import { Navvy } from '../../../services/navvy'
import type {
  iBXRestBookingV1BookingAddResult,
  iBXRestBookingV1BookingGetResult,
  iBXRestBookingV1BookingListResult,
  iBXRestParamBookingV1BookingAdd,
  iBXRestParamBookingV1BookingCreateFromWaitlist,
  iBXRestParamBookingV1BookingList,
  iBXRestParamBookingV1BookingUpdate
} from '../../../typification/rest/booking/v1/booking'
import { $add, $booking, $createfromwaitlist, $delete, $get, $list, $update, $v1 } from '../../../consts/part-name-methods'
import { BXRestNavvyBookingV1BookingClient } from './booking/client'
import { BXRestNavvyBookingV1BookingExternalData } from './booking/externaldata'

export class BXRestNavvyBookingV1Booking  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Клиенты бронирования (`booking.v1.booking.client.*`).
   */
  public readonly client = new BXRestNavvyBookingV1BookingClient()
  /**
   * Связи бронирования с внешними системами (`booking.v1.booking.externalData.*`).
   */
  public readonly externalData = new BXRestNavvyBookingV1BookingExternalData()

  /**
   * Добавляет бронирование
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking/booking-v1-booking-add.html
   */
  add(param: iBXRestParamBookingV1BookingAdd) {
    return this.Navvy.simple<
      iBXRestBookingV1BookingAddResult,
      iBXRestBookingV1BookingAddResult,
      iBXRestParamBookingV1BookingAdd
    >([$booking, $v1, $booking, $add], param)
  }

  /**
   * Создаёт бронирование из записи в листе ожидания
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking/booking-v1-booking-createfromwaitlist.html
   */
  createFromWaitlist(param: iBXRestParamBookingV1BookingCreateFromWaitlist) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamBookingV1BookingCreateFromWaitlist
    >([$booking, $v1, $booking, $createfromwaitlist], param)
  }

  /**
   * Удаляет бронирование
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking/booking-v1-booking-delete.html
   */
  delete(param: iBXRestBookingV1BookingAddResult) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestBookingV1BookingAddResult
    >([$booking, $v1, $booking, $delete], param)
  }

  /**
   * Возвращает информацию о бронировании
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking/booking-v1-booking-get.html
   */
  get(param: iBXRestBookingV1BookingAddResult) {
    return this.Navvy.simple<
      iBXRestBookingV1BookingGetResult,
      iBXRestBookingV1BookingGetResult,
      iBXRestBookingV1BookingAddResult
    >([$booking, $v1, $booking, $get], param)
  }

  /**
   * Возвращает список бронирований
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking/booking-v1-booking-list.html
   */
  list(param: iBXRestParamBookingV1BookingList = {}) {
    return this.Navvy.simple<
      iBXRestBookingV1BookingListResult,
      iBXRestBookingV1BookingListResult,
      iBXRestParamBookingV1BookingList
    >([$booking, $v1, $booking, $list], param)
  }

  /**
   * Обновляет бронирование
   * @see https://apidocs.bitrix24.ru/api-reference/booking/booking/booking-v1-booking-update.html
   */
  update(param: iBXRestParamBookingV1BookingUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1BookingUpdate
    >([$booking, $v1, $booking, $update], param)
  }
}

