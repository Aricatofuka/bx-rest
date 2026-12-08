export interface iBXRestBookingV1BookingDatePeriod {
  from: {
    timestamp: number
    timezone: string
  }
  to: {
    timestamp: number
    timezone: string
  }
}

/** Параметры booking.v1.booking.add. */
export interface iBXRestParamBookingV1BookingAdd {
  fields: {
    resourceIds: number[]
    name?: string
    description?: string
    datePeriod: iBXRestBookingV1BookingDatePeriod
  }
}

/** Результат booking.v1.booking.add. */
export interface iBXRestBookingV1BookingAddResult {
  id: number
}

/** Параметры booking.v1.booking.createfromwaitlist. */
export interface iBXRestParamBookingV1BookingCreateFromWaitlist {
  waitListId: number
  fields: {
    resourceIds: number[]
    datePeriod: iBXRestBookingV1BookingDatePeriod
  }
}

/** Результат booking.v1.booking.get. */
export interface iBXRestBookingV1BookingGetResult {
  booking: {
    datePeriod: iBXRestBookingV1BookingDatePeriod
    description: string | null
    id: number
    name: string
    resourceIds: number[]
  }
}

/** Параметры booking.v1.booking.list. */
export interface iBXRestParamBookingV1BookingList {
  filter?: {
    resourceId?: number[]
    within?: {
      dateFrom: number
      dateTo: number
    }
    createdWithin?: {
      from: string
      to: string
    }
    client?: {
      entities: {
        code: string
        module: string
        id: number
      }[]
    }
  }
  order?: {
    id?: 'ASC' | 'DESC' | 'asc' | 'desc'
    dateFrom?: 'ASC' | 'DESC' | 'asc' | 'desc'
    dateTo?: 'ASC' | 'DESC' | 'asc' | 'desc'
  }
  start?: number
}

/** Результат booking.v1.booking.list. */
export interface iBXRestBookingV1BookingListResult {
  booking: {
    datePeriod: iBXRestBookingV1BookingDatePeriod
    description: string | null
    id: number
    name: string | null
    resourceIds: number[]
  }[]
}

/** Параметры booking.v1.booking.update. */
export interface iBXRestParamBookingV1BookingUpdate {
  id: number
  fields: {
    resourceIds?: number[]
    name?: string
    description?: string
    datePeriod?: iBXRestBookingV1BookingDatePeriod
  }
}
