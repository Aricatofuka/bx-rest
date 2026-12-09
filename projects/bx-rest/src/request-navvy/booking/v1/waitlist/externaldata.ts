import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestBookingV1WaitlistExternalDataListResult,
  iBXRestParamBookingV1WaitlistExternalDataSet,
  iBXRestParamBookingV1WaitlistExternalDataUnset
} from '../../../../typification/rest/booking/v1/waitlist/externaldata'
import { iBXRestParamBookingV1WaitlistExternalDataList } from '../../../../typification/rest/booking'
import { $booking, $externaldata, $list, $set, $unset, $v1, $waitlist } from '../../../../consts/part-name-methods'

export class BXRestNavvyBookingV1WaitlistExternalData  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает связи записи в лист ожидания с внешними системами
   * @see https://apidocs.bitrix24.ru/api-reference/booking/waitlist/external-data/booking-v1-waitlist-externaldata-list.html
   */
  list(param: iBXRestParamBookingV1WaitlistExternalDataList) {
    return this.Navvy.simple<
      iBXRestBookingV1WaitlistExternalDataListResult,
      iBXRestBookingV1WaitlistExternalDataListResult,
      iBXRestParamBookingV1WaitlistExternalDataList
    >([$booking, $v1, $waitlist, $externaldata, $list], param)
  }

  /**
   * Устанавливает связи для записи в лист ожидания с внешними системами
   * @see https://apidocs.bitrix24.ru/api-reference/booking/waitlist/external-data/booking-v1-waitlist-externaldata-set.html
   */
  set(param: iBXRestParamBookingV1WaitlistExternalDataSet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1WaitlistExternalDataSet
    >([$booking, $v1, $waitlist, $externaldata, $set], param)
  }

  /**
   * Удаляет связи для записи в лист ожидания с внешними системами
   * @see https://apidocs.bitrix24.ru/api-reference/booking/waitlist/external-data/booking-v1-waitlist-externaldata-unset.html
   */
  unset(param: iBXRestParamBookingV1WaitlistExternalDataUnset) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamBookingV1WaitlistExternalDataUnset
    >([$booking, $v1, $waitlist, $externaldata, $unset], param)
  }
}
