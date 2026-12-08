/** Параметры booking.v1.resourcetype.add. */
export interface iBXRestParamBookingV1ResourcetypeAdd {
  fields: {
    name: string
    code: string
    isInfoNotificationOn?: string
    isConfirmationNotificationOn?: string
    templateTypeConfirmation?: string
    isReminderNotificationOn?: string
    templateTypeReminder?: string
    isFeedbackNotificationOn?: string
    templateTypeFeedback?: string
    isDelayedNotificationOn?: string
    templateTypeDelayed?: string
    isCancellationNotificationOn?: string
    cancellationNotificationDelay?: number
    infoNotificationDelay?: number
    reminderNotificationDelay?: number
    delayedNotificationDelay?: number
    delayedCounterDelay?: number
    confirmationNotificationDelay?: number
    confirmationNotificationRepetitions?: number
    confirmationNotificationRepetitionsInterval?: number
    confirmationCounterDelay?: number
    senderCode?: string
    templateTypeInfo?: string
  }
}

/** Результат booking.v1.resourcetype.add. */
export interface iBXRestBookingV1ResourcetypeAddResult {
  id: number
}

/** Результат booking.v1.resourcetype.get. */
export interface iBXRestBookingV1ResourcetypeGetResult {
  resourceType: {
    code: string
    confirmationCounterDelay: number
    confirmationNotificationDelay: number
    confirmationNotificationRepetitions: number | null
    confirmationNotificationRepetitionsInterval: number
    delayedCounterDelay: number
    delayedNotificationDelay: number
    id: number
    infoNotificationDelay: number | null
    isConfirmationNotificationOn: string
    isDelayedNotificationOn: string
    isFeedbackNotificationOn: string
    isReminderNotificationOn: string
    name: string
    reminderNotificationDelay: number
    templateTypeConfirmation: string
    templateTypeDelayed: string
    templateTypeFeedback: string
    templateTypeReminder: string
  }
}

/** Параметры booking.v1.resourcetype.list. */
export interface iBXRestParamBookingV1ResourcetypeList {
  filter?: {
    searchQuery?: string
    moduleId?: string
    name?: string
    code?: string
  }
  order?: {
    id?: string
    name?: string
    code?: string
  }
  start?: number
}

/** Результат booking.v1.resourcetype.list. */
export interface iBXRestBookingV1ResourcetypeListResult {
  resourceType: {
    code: string
    confirmationCounterDelay: number
    confirmationNotificationDelay: number
    confirmationNotificationRepetitions: number | null
    confirmationNotificationRepetitionsInterval: number
    delayedCounterDelay: number
    delayedNotificationDelay: number
    id: number
    infoNotificationDelay: number | null
    isConfirmationNotificationOn: string
    isDelayedNotificationOn: string
    isFeedbackNotificationOn: string
    isReminderNotificationOn: string
    name: string
    reminderNotificationDelay: number
    templateTypeConfirmation: string
    templateTypeDelayed: string
    templateTypeFeedback: string
    templateTypeReminder: string
    cancellationNotificationDelay?: number
    isCancellationNotificationOn?: string
    isInfoNotificationOn?: string
    senderCode?: null
  }[]
}

/** Параметры booking.v1.resourcetype.update. */
export interface iBXRestParamBookingV1ResourcetypeUpdate {
  id: number
  fields: {
    name?: string
    code?: string
    isInfoNotificationOn?: string
    isConfirmationNotificationOn?: string
    templateTypeConfirmation?: string
    isReminderNotificationOn?: string
    templateTypeReminder?: string
    isFeedbackNotificationOn?: string
    templateTypeFeedback?: string
    isDelayedNotificationOn?: string
    templateTypeDelayed?: string
    infoNotificationDelay?: number
    reminderNotificationDelay?: number
    delayedNotificationDelay?: number
    delayedCounterDelay?: number
    confirmationNotificationDelay?: number
    confirmationNotificationRepetitions?: number
    confirmationNotificationRepetitionsInterval?: number
    confirmationCounterDelay?: number
    isCancellationNotificationOn?: string
    cancellationNotificationDelay?: number
    senderCode?: string
    templateTypeInfo?: string
  }
}
