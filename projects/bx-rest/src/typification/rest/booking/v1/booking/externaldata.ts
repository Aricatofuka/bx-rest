export interface iBXRestBookingV1BookingExternaldataExternalData {
  entityTypeId: string
  moduleId: string
  value: string
}

/** Результат booking.v1.booking.externaldata.list. */
export interface iBXRestBookingV1BookingExternalDataListResult {
  externalData: iBXRestBookingV1BookingExternaldataExternalData[]
}

/** Параметры booking.v1.booking.externaldata.set. */
export interface iBXRestParamBookingV1BookingExternalDataSet {
  bookingId: number
  externalData: iBXRestBookingV1BookingExternaldataExternalData[]
}

/** Параметры booking.v1.booking.externaldata.unset. */
export interface iBXRestParamBookingV1BookingExternalDataUnset {
  bookingId: number
}
