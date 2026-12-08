export interface iBXRestBookingV1WaitlistWaitList {
  id: number
  note: string | null
}

/** Параметры booking.v1.waitlist.add. */
export interface iBXRestParamBookingV1WaitlistAdd {
  fields: {
    note?: string
  }
}

/** Параметры booking.v1.waitlist.createfrombooking. */
export interface iBXRestParamBookingV1WaitlistCreateFromBooking {
  bookingId: number
}

/** Параметры booking.v1.waitlist.delete. */
export interface iBXRestParamBookingV1WaitlistDelete {
  id: number
}

/** Результат booking.v1.waitlist.get. */
export interface iBXRestBookingV1WaitlistGetResult {
  waitList: iBXRestBookingV1WaitlistWaitList
}

/** Параметры booking.v1.waitlist.list. */
export interface iBXRestParamBookingV1WaitlistList {
  filter?: {
    from: string
    to: string
  }
  start?: number
}

/** Результат booking.v1.waitlist.list. */
export interface iBXRestBookingV1WaitlistListResult {
  waitList: iBXRestBookingV1WaitlistWaitList[]
}

/** Параметры booking.v1.waitlist.update. */
export interface iBXRestParamBookingV1WaitlistUpdate {
  id: number
  fields: {
    note?: string
  }
}
