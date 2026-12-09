import { Navvy } from '../../../services/navvy'
import type {
  iBXRestBookingV1WaitlistGetResult,
  iBXRestBookingV1WaitlistListResult,
  iBXRestParamBookingV1WaitlistAdd,
  iBXRestParamBookingV1WaitlistCreateFromBooking,
  iBXRestParamBookingV1WaitlistDelete,
  iBXRestParamBookingV1WaitlistList,
  iBXRestParamBookingV1WaitlistUpdate
} from '../../../typification/rest/booking/v1/waitlist'
import { iBXRestParamBookingV1WaitlistGet } from '../../../typification/rest/booking'
import { $add, $booking, $createfrombooking, $delete, $get, $list, $update, $v1, $waitlist } from '../../../consts/part-name-methods'
import { BXRestNavvyBookingV1WaitlistClient } from './waitlist/client'
import { BXRestNavvyBookingV1WaitlistExternalData } from './waitlist/externaldata'

export class BXRestNavvyBookingV1Waitlist  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Клиенты записи в лист ожидания (`booking.v1.waitlist.client.*`).
   */
  public readonly client = new BXRestNavvyBookingV1WaitlistClient()
  /**
   * Связи записи в лист ожидания с внешними системами (`booking.v1.waitlist.externalData.*`).
   */
  public readonly externalData = new BXRestNavvyBookingV1WaitlistExternalData()

  /**
   * Добавляет запись в лист ожидания
   * @see https://apidocs.bitrix24.ru/api-reference/booking/waitlist/booking-v1-waitlist-add.html
   */
  add(param: iBXRestParamBookingV1WaitlistAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamBookingV1WaitlistAdd
    >([$booking, $v1, $waitlist, $add], param)
  }

  /**
   * Создаёт запись в листе ожидания из бронирования
   * @see https://apidocs.bitrix24.ru/api-reference/booking/waitlist/booking-v1-waitlist-createfrombooking.html
   */
  createFromBooking(param: iBXRestParamBookingV1WaitlistCreateFromBooking) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamBookingV1WaitlistCreateFromBooking
    >([$booking, $v1, $waitlist, $createfrombooking], param)
  }

  /**
   * Удаляет запись из листа ожидания
   * @see https://apidocs.bitrix24.ru/api-reference/booking/waitlist/booking-v1-waitlist-delete.html
   */
  delete(param: iBXRestParamBookingV1WaitlistDelete) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1WaitlistDelete
    >([$booking, $v1, $waitlist, $delete], param)
  }

  /**
   * Возвращает запись из листа ожидания
   * @see https://apidocs.bitrix24.ru/api-reference/booking/waitlist/booking-v1-waitlist-get.html
   */
  get(param: iBXRestParamBookingV1WaitlistGet) {
    return this.Navvy.simple<
      iBXRestBookingV1WaitlistGetResult,
      iBXRestBookingV1WaitlistGetResult,
      iBXRestParamBookingV1WaitlistGet
    >([$booking, $v1, $waitlist, $get], param)
  }

  /**
   * Возвращает список записей из листа ожидания
   * @see https://apidocs.bitrix24.ru/api-reference/booking/waitlist/booking-v1-waitlist-list.html
   */
  list(param: iBXRestParamBookingV1WaitlistList = {}) {
    return this.Navvy.simple<
      iBXRestBookingV1WaitlistListResult,
      iBXRestBookingV1WaitlistListResult,
      iBXRestParamBookingV1WaitlistList
    >([$booking, $v1, $waitlist, $list], param)
  }

  /**
   * Обновляет запись в листе ожидания
   * @see https://apidocs.bitrix24.ru/api-reference/booking/waitlist/booking-v1-waitlist-update.html
   */
  update(param: iBXRestParamBookingV1WaitlistUpdate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1WaitlistUpdate
    >([$booking, $v1, $waitlist, $update], param)
  }
}
