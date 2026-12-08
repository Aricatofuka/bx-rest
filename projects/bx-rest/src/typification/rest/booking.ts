/** Parameters required by the corresponding online-booking REST methods. */
export interface iBXRestParamBookingV1BookingClientList {
  bookingId: number
}

export interface iBXRestParamBookingV1BookingExternalDataList {
  bookingId: number
}

export interface iBXRestParamBookingV1ResourceGet {
  id: number
}

export interface iBXRestParamBookingV1ResourceSlotsList {
  resourceId: number
}

export interface iBXRestParamBookingV1WaitlistGet {
  id: number
}

export interface iBXRestParamBookingV1WaitlistClientList {
  waitListId: number
}

export interface iBXRestParamBookingV1WaitlistExternalDataList {
  waitListId: number
}

export type * from './booking/v1/booking'
export type * from './booking/v1/booking/client'
export type * from './booking/v1/booking/externaldata'
export type * from './booking/v1/clienttype'
export type * from './booking/v1/resource'
export type * from './booking/v1/resource/slots'
export type * from './booking/v1/resourcetype'
export type * from './booking/v1/waitlist'
export type * from './booking/v1/waitlist/client'
export type * from './booking/v1/waitlist/externaldata'
