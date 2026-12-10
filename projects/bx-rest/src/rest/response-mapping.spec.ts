import { afterAll, beforeAll, expect, it } from 'vitest'
import { firstValueFrom } from 'rxjs'
import { BXRestMapCrmCompany } from '../map/crm/company'
import { PortalStub, startPortalStub } from '../testing/portal-stub'
import { BXRestNavvy } from './navvy'

let portal: PortalStub
let bx: BXRestNavvy

beforeAll(async () => {
  portal = await startPortalStub()
  bx = new BXRestNavvy({
    auth: { source: () => 'token', key: 'auth' },
    urls: { source: 'string', key: portal.url, additional_part: 'rest' },
  })
})

afterAll(() => portal.close())

it('crm.company.get and crm.company.list preserve employee range codes', async () => {
  const company = { ID: '1', EMPLOYEES: 'EMPLOYEES_1' }
  portal.handle(({ method }) => ({
    result: method === 'crm.company.get'
      ? company
      : [company, { ID: '2', EMPLOYEES: '10' }, { ID: '3', EMPLOYEES: null }],
  }))

  const result = await firstValueFrom(bx.crm.company.get({ id: 1 }).res())
  const list = await firstValueFrom(bx.crm.company.list({}).res())

  expect(result?.EMPLOYEES).toBe('EMPLOYEES_1')
  expect(list?.map(item => item.EMPLOYEES)).toEqual(['EMPLOYEES_1', 10, undefined])
  expect(BXRestMapCrmCompany.localToHttp({ ID: 1, EMPLOYEES: 'EMPLOYEES_1' })).toEqual(
    expect.objectContaining(company),
  )
})

it('department.get maps leader IDs and leaves leaderless departments without UF_HEAD', async () => {
  portal.handle(() => ({
    result: [
      { ID: '1', NAME: 'Main', SORT: 10, UF_HEAD: '7' },
      { ID: '2', NAME: 'Support', SORT: 20, PARENT: '1' },
      { ID: '3', NAME: 'Sales', SORT: 30, PARENT: '1', UF_HEAD: '8' },
    ],
  }))

  const departments = await firstValueFrom(bx.department.get().res())

  expect(departments).toStrictEqual([
    { ID: 1, NAME: 'Main', SORT: 10, UF_HEAD: 7 },
    { ID: 2, NAME: 'Support', SORT: 20, PARENT: 1 },
    { ID: 3, NAME: 'Sales', SORT: 30, PARENT: 1, UF_HEAD: 8 },
  ])
})

it('im.recent.list maps personal dialogs and group chats in the same response', async () => {
  const date = '2026-01-01T12:00:00+03:00'
  const message = { date }
  const directChat = { text_field_enabled: true, background_id: null, mute_list: [] }
  portal.handle(() => ({
    result: {
      items: [
        {
          id: 7, type: 'user', date_update: date, message, chat: directChat,
          user: { id: 7, birthday: '29-02', last_activity_date: false, mobile_last_date: false },
        },
        { id: 'chat7', type: 'chat', date_update: date, message, chat: { id: 7, date_create: date } },
      ],
      hasMore: false,
    },
  }))

  const result = await firstValueFrom(bx.im.recent.list({}).resAll())

  expect(result?.items).toMatchObject([
    {
      id: 7,
      date_update: new Date(date),
      message: { date: new Date(date) },
      user: { id: 7, birthday: new Date(2000, 1, 29), last_activity_date: undefined, mobile_last_date: false },
    },
    { id: 'chat7', chat: { id: 7, date_create: new Date(date) } },
  ])
  expect(result?.items[0].chat).toStrictEqual(directChat)
})

it('timeman.status accepts a response containing only CLOSED', async () => {
  portal.handle(() => ({ result: { STATUS: 'CLOSED' } }))

  const result = await firstValueFrom(bx.timeMan.status().res())

  expect(result).toMatchObject({ STATUS: 'CLOSED', DURATION: 0, TIME_LEAKS: 0 })
  expect(result?.TIME_START).toBeUndefined()
  expect(result?.TIME_FINISH).toBeUndefined()
})

it('timeman.status maps durations and timestamps when the portal sends them', async () => {
  const start = '2026-01-01T09:00:00+03:00'
  const finish = '2026-01-01T17:15:05+03:00'
  portal.handle(() => ({
    result: {
      STATUS: 'CLOSED',
      TIME_START: start,
      TIME_FINISH: finish,
      DURATION: '08:15:05',
      TIME_LEAKS: '00:10:30',
      IP_OPEN: '192.0.2.1',
      IP_CLOSE: '192.0.2.2',
    },
  }))

  const result = await firstValueFrom(bx.timeMan.status().res())

  expect(result).toMatchObject({
    DURATION: 29705,
    TIME_LEAKS: 630,
    TIME_START: new Date(start),
    TIME_FINISH: new Date(finish),
    IP_OPEN: '192.0.2.1',
    IP_CLOSE: '192.0.2.2',
  })
})
