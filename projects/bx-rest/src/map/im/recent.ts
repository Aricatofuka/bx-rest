import {
  iBXRestImDialogRecentGet, iBXRestImDialogRecentGetChatChatDataHttp, iBXRestImDialogRecentGetChatUserDataBase,
  iBXRestImDialogRecentGetHttp,
} from '../../typification/rest/im/dialog/recent/get'
import { toDate, toNum } from '../../services/base'
import {
  iBXRestImDialogRecentList,
  iBXRestImDialogRecentListHttp
} from '../../typification/rest/im/dialog/recent/list'

export class BXRestMapImRecent {

  static get(value: iBXRestImDialogRecentGetHttp[] | undefined): iBXRestImDialogRecentGet[] | undefined {

      return value
        ? value.map(i => ({
          ...i,
          ...{
            date_update: toDate(i.date_update),
            counter: toNum(i.counter),
            user: BXRestMapImRecent.mapUser(i.user),
            chat: BXRestMapImRecent.mapChat(i.chat),
          }
        }))
        : undefined

  }

  static list(value: iBXRestImDialogRecentListHttp | undefined): iBXRestImDialogRecentList | undefined {
    if (!value) return undefined

    return {
      ...value,
      items: value.items.map(item => ({
        ...item,
        id: typeof item.id === 'string' && item.id.startsWith('chat') ? item.id : toNum(item.id),
        date_update: toDate(item.date_update),
        lines: item.lines ? { ...item.lines, date_create: toDate(item.lines.date_create) } : undefined,
        message: { ...item.message, date: toDate(item.message.date) },
        chat: item.chat && 'date_create' in item.chat
          ? { ...item.chat, date_create: toDate(item.chat.date_create) }
          : item.chat,
        user: item.user
          ? {
            ...item.user,
            birthday: BXRestMapImRecent.mapBirthday(item.user.birthday),
            last_activity_date: item.user.last_activity_date ? toDate(item.user.last_activity_date) : undefined,
            mobile_last_date: item.user.mobile_last_date ? toDate(item.user.mobile_last_date) : false,
          }
          : undefined,
      })),
    }
  }

  private static mapBirthday(value?: string | false): Date | false {
    if (!value) return false

    // Портал отдаёт день и месяц без года. Високосный год позволяет сохранить 29 февраля.
    return /^\d{2}-\d{2}$/.test(value) ? toDate(`${value}-2000`, 'dd-MM-yyyy') : toDate(value)
  }

  static isIBXRestImDialogRecentGetChatChatDataHttp(item: iBXRestImDialogRecentGetChatChatDataHttp | iBXRestImDialogRecentGetChatUserDataBase): item is iBXRestImDialogRecentGetChatChatDataHttp {
    return 'id' in item
  }

  private static mapUser(user: iBXRestImDialogRecentGetHttp['user']): iBXRestImDialogRecentGet['user'] {
    if (!user || !user.id) {
      return undefined
    }

    return {
      ...user,
      id: toNum(user.id),
      last_activity_date: user.last_activity_date ? toDate(user.last_activity_date) : false,
      mobile_last_date: user.mobile_last_date ? toDate(user.mobile_last_date) : false,
      absent: user.absent ? toDate(user.absent) : false,
    }
  }

  private static mapChat(chat: iBXRestImDialogRecentGetHttp['chat']): iBXRestImDialogRecentGet['chat'] {
    if (!chat) {
      return undefined
    }

    if (BXRestMapImRecent.isIBXRestImDialogRecentGetChatChatDataHttp(chat)) {
      return {
        ...chat,
        id: toNum(chat.id),
        date_create: toDate(chat.date_create)
      }
    }

    return chat
  }
}
