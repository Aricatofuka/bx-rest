import { firstValueFrom, from, type ObservableInput } from 'rxjs'
import { BXRestNavvy, isBXRestAnswerSuccess } from 'bx-rest'

export interface BookingTestDataIds {
  resourceTypeId: number
  resourceId: number
  bookingId: number
  waitListId: number
}

/**
 * Создаёт минимальные тестовые данные Booking. Запускается только по явному действию пользователя;
 * записи намеренно остаются в портале, чтобы их ID можно было использовать при проверке методов.
 */
export async function createBookingTestData(client = new BXRestNavvy()): Promise<BookingTestDataIds> {
  const existingTypes = await call(client.booking.v1.resourceType.list({ filter: { moduleId: 'booking' } }))
  const typeRows = (existingTypes as { resourceType?: { id?: unknown }[] }).resourceType ?? []
  const resourceTypeId = positiveId(typeRows.find(type => positiveId(type.id))?.id)
    ?? positiveId(await call(client.booking.v1.resourceType.add({
      fields: { name: `bx-rest test ${Date.now()}`, code: `bx_rest_test_${Date.now()}` },
    })))
  if (!resourceTypeId) throw new Error('Bitrix24 did not return a resource type ID')

  const suffix = new Date().toISOString().replace(/\D/g, '').slice(0, 14)
  const resourceId = positiveId(await call(client.booking.v1.resource.add({
    fields: { name: `bx-rest test ${suffix}`, description: 'Created by bx-rest method check', typeId: resourceTypeId },
  })))
  if (!resourceId) throw new Error('Bitrix24 did not return a resource ID')

  const from = new Date()
  from.setUTCDate(from.getUTCDate() + 2)
  from.setUTCHours(9, 0, 0, 0) // 12:00 Europe/Moscow
  const to = new Date(from.getTime() + 30 * 60_000)
  const datePeriod = {
    from: { timestamp: Math.floor(from.getTime() / 1000), timezone: 'Europe/Moscow' },
    to: { timestamp: Math.floor(to.getTime() / 1000), timezone: 'Europe/Moscow' },
  }
  const bookingResult = await call(client.booking.v1.booking.add({
    fields: { name: `bx-rest test ${suffix}`, description: 'Created by bx-rest method check', resourceIds: [resourceId], datePeriod },
  })) as { id?: unknown } | number
  const bookingId = positiveId(typeof bookingResult === 'object' ? bookingResult.id : bookingResult)
  if (!bookingId) throw new Error('Bitrix24 did not return a booking ID')

  const waitListId = positiveId(await call(client.booking.v1.waitlist.add({
    fields: { note: `bx-rest test ${suffix}` },
  })))
  if (!waitListId) throw new Error('Bitrix24 did not return a waitlist ID')

  return { resourceTypeId, resourceId, bookingId, waitListId }
}

async function call(request: unknown): Promise<unknown> {
  const req = request as { resVanilla?: () => ObservableInput<unknown> }
  if (typeof req.resVanilla !== 'function') throw new Error('Booking SDK method did not return a request')
  const answer = await firstValueFrom(from(req.resVanilla())) as { result?: unknown }
  if (!isBXRestAnswerSuccess(answer)) {
    const error = answer as { error?: unknown, error_description?: unknown }
    throw new Error(`${String(error.error ?? 'Booking API error')}: ${String(error.error_description ?? '')}`)
  }
  return answer.result
}

function positiveId(value: unknown): number | undefined {
  const id = Number(value)
  return Number.isInteger(id) && id > 0 ? id : undefined
}
