import type { ClientRestMethod } from 'bx-rest-demo-shared/method-check'

/**
 * Параметры для вкладки «Проверка методов».
 *
 * Значения здесь попадут в браузерную сборку. Указывайте только параметры
 * методов (например, ID записей), никогда не токены и не URL вебхуков.
 */
export const environment = {
  methodCheckParams: {
    // Пример: 'booking.v1.booking.client.list': { bookingId: 42 },
  } satisfies Partial<Record<ClientRestMethod, Readonly<Record<string, unknown>>>>,
}

