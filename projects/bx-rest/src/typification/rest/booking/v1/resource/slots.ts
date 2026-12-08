import type { iBXRestYesNo } from '../../../base/yes-no'

/** Результат booking.v1.resource.slots.list. */
export interface iBXRestBookingV1ResourceSlotsListResult {
  slots: {
    from: number
    id: number
    isCompanySchedule: iBXRestYesNo
    slotSize: number
    timezone: string
    to: number
    weekDays: string[]
  }[]
}

/** Параметры booking.v1.resource.slots.set. */
export interface iBXRestParamBookingV1ResourceSlotsSet {
  resourceId: number
  slots: {
    from?: number
    to?: number
    timezone: string
    weekDays?: string[]
    slotSize: number
    isCompanySchedule?: string
  }[]
}

/** Параметры booking.v1.resource.slots.unset. */
export interface iBXRestParamBookingV1ResourceSlotsUnset {
  resourceId: number
}
