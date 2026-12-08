export interface iBXRestBookingV1WaitlistClientType {
  code: string
  module: string
}

export interface iBXRestBookingV1WaitlistClientWaitListClient {
  id: number
  type: iBXRestBookingV1WaitlistClientType
}

/** Результат booking.v1.waitlist.client.list. */
export interface iBXRestBookingV1WaitlistClientListResult {
  waitListClient: iBXRestBookingV1WaitlistClientWaitListClient[]
}

/** Параметры booking.v1.waitlist.client.set. */
export interface iBXRestParamBookingV1WaitlistClientSet {
  waitListId: number
  clients: iBXRestBookingV1WaitlistClientWaitListClient[]
}

/** Параметры booking.v1.waitlist.client.unset. */
export interface iBXRestParamBookingV1WaitlistClientUnset {
  waitListId: number
}
