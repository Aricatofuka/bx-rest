import type { iBXRestParamSort } from '../../../base/sort'

/** Параметры imbot.v2.Chat.user.add. */
export interface iBXRestParamImbotV2ChatUserAdd {
  botId: number
  botToken?: string
  dialogId: string
  userIds?: number[]
}

/** Результат imbot.v2.Chat.user.add. */
export interface iBXRestImbotV2ChatUserAddResult {
  result: boolean
}

/** Параметры imbot.v2.Chat.user.delete. */
export interface iBXRestParamImbotV2ChatUserDelete {
  botId: number
  botToken?: string
  dialogId: string
  userId: number
}

/** Параметры imbot.v2.Chat.user.list. */
export interface iBXRestParamImbotV2ChatUserList {
  botId: number
  botToken?: string
  dialogId: string
  order?: Record<string, iBXRestParamSort>
  limit?: number
}

/** Результат imbot.v2.Chat.user.list. */
export type iBXRestImbotV2ChatUserListResult = {
  id: number
  active: boolean
  name: string
  firstName: string
  lastName: string
  workPosition: string
  color: string
  avatar: string
  gender: string
  birthday: string
  extranet: boolean
  bot: boolean
  connector: boolean
  externalAuthId: string
  status: string
  idle: boolean
  lastActivityDate: string
  mobileLastDate: boolean
  desktopLastDate: string
  absent: boolean
  departments: number[]
  phones: boolean
  type: string
  website: string
  email: string
}[]
