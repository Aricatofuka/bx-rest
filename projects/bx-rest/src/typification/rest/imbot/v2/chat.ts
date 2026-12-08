export interface iBXRestImbotV2ChatEntityLink {
  type: string
  url: string
  id: string
}

export interface iBXRestImbotV2ChatLastMessageViews {
  messageId: number
  firstViewers: unknown[]
  countOfViewers: number
}

export interface iBXRestImbotV2ChatPermissions {
  manageUsersAdd: string
  manageUsersDelete: string
  manageUi: string
  manageSettings: string
  manageMessages: string
  manageMessagesAutoDelete: string
  manageGuestInvites: string
  manageDelete: string
  canPost: string
}

export type iBXRestImbotV2ChatColor =
  | 'red'
  | 'green'
  | 'mint'
  | 'lightBlue'
  | 'darkBlue'
  | 'purple'
  | 'aqua'
  | 'pink'
  | 'lime'
  | 'brown'
  | 'azure'
  | 'khaki'
  | 'sand'
  | 'marengo'
  | 'gray'
  | 'graphite'

export interface iBXRestImbotV2ChatUsers {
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
  lastActivityDate: boolean
  mobileLastDate: boolean
  desktopLastDate: boolean
  absent: boolean
  departments: unknown[]
  phones: boolean
  type: string
  website: string
  email: string
}

export interface iBXRestImbotV2Chat {
  id: number
  dialogId: string
  name: string
  description: string
  type: string
  messageType: string
  owner: number
  color: string
  avatar: string
  extranet: boolean
  containsCollaber: boolean
  entityType: string
  entityId: string
  entityData1: string
  entityData2: string
  entityData3: string
  entityLink: iBXRestImbotV2ChatEntityLink
  diskFolderId: null
  role: string
  permissions: iBXRestImbotV2ChatPermissions
  hasManageCapability: boolean
  canHaveThreads: boolean
  muteList: unknown[]
  parentChatId: null
  parentMessageId: null
  isNew: boolean
  textFieldEnabled: boolean
  backgroundId: null
  dateCreate: string
  lastMessageId: number
  lastMessageViews: iBXRestImbotV2ChatLastMessageViews
  lastId: number
  managerList: number[]
  markedId: number
  messageCount: number
  public: string
  unreadId: number
  userCounter: number
  guestCount: number
}

/** Параметры imbot.v2.Chat.add. */
export interface iBXRestParamImbotV2ChatAdd {
  botId: number
  botToken?: string
  fields?: {
    type?: string
    title?: string
    description?: string
    color?: iBXRestImbotV2ChatColor
    avatar?: unknown
    userIds?: number[]
    ownerId?: number
  }
}

/** Результат imbot.v2.Chat.add. */
export interface iBXRestImbotV2ChatAddResult {
  chat: iBXRestImbotV2Chat
  users: iBXRestImbotV2ChatUsers[]
}

/** Параметры imbot.v2.Chat.leave. */
export interface iBXRestParamImbotV2ChatLeave {
  botId: number
  botToken?: string
  dialogId: string
}

/** Результат imbot.v2.Chat.leave. */
export interface iBXRestImbotV2ChatLeaveResult {
  result: boolean
}

/** Параметры imbot.v2.Chat.setOwner. */
export interface iBXRestParamImbotV2ChatSetOwner {
  botId: number
  botToken?: string
  dialogId: string
  userId: number
}

/** Параметры imbot.v2.Chat.update. */
export interface iBXRestParamImbotV2ChatUpdate {
  botId: number
  botToken?: string
  dialogId: string
  fields?: {
    title?: string
    description?: string
    color?: iBXRestImbotV2ChatColor
    avatar?: unknown
  }
}
