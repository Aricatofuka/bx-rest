export interface iBXRestBookingV1WaitlistExternaldataExternalData {
  entityTypeId: string
  moduleId: string
  value: string
}

/** Результат booking.v1.waitlist.externaldata.list. */
export interface iBXRestBookingV1WaitlistExternalDataListResult {
  externalData: iBXRestBookingV1WaitlistExternaldataExternalData[]
}

/** Параметры booking.v1.waitlist.externaldata.set. */
export interface iBXRestParamBookingV1WaitlistExternalDataSet {
  waitListId: number
  externalData: iBXRestBookingV1WaitlistExternaldataExternalData[]
}

/** Параметры booking.v1.waitlist.externaldata.unset. */
export interface iBXRestParamBookingV1WaitlistExternalDataUnset {
  waitListId: number
}
