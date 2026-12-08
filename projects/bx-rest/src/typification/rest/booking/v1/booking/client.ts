export interface iBXRestBookingV1BookingClientType {
  code: string
  module: string
}

export interface iBXRestBookingV1BookingClient {
  id: number
  type: iBXRestBookingV1BookingClientType
}

/** Результат booking.v1.booking.client.list. */
export interface iBXRestBookingV1BookingClientListResult {
  bookingClient: iBXRestBookingV1BookingClient[]
}

/** Параметры booking.v1.booking.client.set. */
export interface iBXRestParamBookingV1BookingClientSet {
  bookingId: number
  clients: iBXRestBookingV1BookingClient[]
}

/** Параметры booking.v1.booking.client.unset. */
export interface iBXRestParamBookingV1BookingClientUnset {
  bookingId: number
}
