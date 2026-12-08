/** Параметры booking.v1.resource.add. */
export interface iBXRestParamBookingV1ResourceAdd {
  fields: {
    name: string
    description?: string
    typeId: number
    isMain?: string
    isOverbookingAllowed?: string
    isDealCreationEnabled?: string
    dealCategoryId?: number
    isInfoNotificationOn?: string
    templateTypeInfo?: string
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
  }
}

/** Параметры booking.v1.resource.delete. */
export interface iBXRestParamBookingV1ResourceDelete {
  id: number
}

/** Результат booking.v1.resource.get. */
export interface iBXRestBookingV1ResourceGetResult {
  resource: {
    cancellationNotificationDelay: number | null
    confirmationCounterDelay: number | null
    confirmationNotificationDelay: number | null
    confirmationNotificationRepetitions: number | null
    confirmationNotificationRepetitionsInterval: number | null
    dealCategoryId: number | null
    delayedCounterDelay: number | null
    delayedNotificationDelay: number | null
    description: string | null
    id: number
    infoNotificationDelay: number | null
    isCancellationNotificationOn: string
    isConfirmationNotificationOn: string
    isDealCreationEnabled: string
    isDelayedNotificationOn: string
    isFeedbackNotificationOn: string
    isInfoNotificationOn: string
    isMain: string
    isOverbookingAllowed: string
    isReminderNotificationOn: string
    name: string | null
    reminderNotificationDelay: number | null
    senderCode: string
    templateTypeConfirmation: string
    templateTypeDelayed: string
    templateTypeFeedback: string
    templateTypeInfo: string
    templateTypeReminder: string
    typeId: number
    unavailableFrom?: null
    unavailableUntil?: null
  }
}

/** Параметры booking.v1.resource.list. */
export interface iBXRestParamBookingV1ResourceList {
  filter?: {
    searchQuery?: string
    isMain?: string
    isOverbookingAllowed?: string
    typeId?: number
    name?: string
    description?: string
  }
  order?: {
    id?: string
    name?: string
  }
  start?: number
}

/** Результат booking.v1.resource.list. */
export interface iBXRestBookingV1ResourceListResult {
  resource: {
    confirmationCounterDelay: number
    confirmationNotificationDelay: number
    confirmationNotificationRepetitions: number | null
    confirmationNotificationRepetitionsInterval: number
    dealCategoryId: number | null
    delayedCounterDelay: number
    delayedNotificationDelay: number
    description: string | null
    id: number
    infoNotificationDelay: number | null
    isConfirmationNotificationOn: string
    isDealCreationEnabled: string
    isDelayedNotificationOn: string
    isFeedbackNotificationOn: string
    isInfoNotificationOn: string
    isMain: string
    isOverbookingAllowed: string
    isReminderNotificationOn: string
    name: string
    reminderNotificationDelay: number
    templateTypeConfirmation: string
    templateTypeDelayed: string
    templateTypeFeedback: string
    templateTypeInfo: string
    templateTypeReminder: string
    typeId: number
    unavailableFrom?: null
    unavailableUntil?: null
  }[]
}

/** Параметры booking.v1.resource.update. */
export interface iBXRestParamBookingV1ResourceUpdate {
  id: number
  fields: {
    name?: string
    description?: string
    typeId?: number
    isMain?: string
    isOverbookingAllowed?: string
    isDealCreationEnabled?: string
    dealCategoryId?: number
    isInfoNotificationOn?: string
    templateTypeInfo?: string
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
  }
}
