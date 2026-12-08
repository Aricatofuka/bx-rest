/** Параметры imopenlines.session.history.get. */
export interface iBXRestParamImopenlinesSessionHistoryGet {
  SESSION_ID?: number
  CHAT_ID?: number
  LIMIT?: number
  LAST_ID?: number
  LAST_DATE?: number
}

/** Результат imopenlines.session.history.get. */
export interface iBXRestImopenlinesSessionHistoryGetResult {
  chatId: number
  canJoin: string
  canVoteHead: string
  sessionId: number
  sessionVoteHead: number
  sessionCommentHead: string | null
  userId: string
  message: Record<string, {
    id: string
    chatid: string
    senderid: string
    recipientid: string
    date: string
    text: string
    textlegacy: string
    params: Record<string, unknown>
  }>
  usersMessage: Record<string, string[]>
  users: Record<string, {
    id: string
    name: string
    firstName: string
    lastName: string
    workPosition: string | null
    avatar: string
    avatarId: string | null
    gender: string
    extranet: boolean
    connector: boolean
    profile: string
    externalAuthId: string
    status: string | null
    lastActivityDate: string
    departments: number[]
    type: string
  }>
  openlines: Record<string, Record<string, boolean>>
  userInGroup: Record<string, {
    id: number
    users: string[]
  }>
  woUserInGroup: string[]
  chat: Record<string, {
    id: string
    name: string
    owner: string
    entityType: string
    entityId: string
    entityData1: string
    entityData2: string
    entityData3: string
    messageCount: number
    public: string
    muteList: Record<string, boolean>
    managerList: number[]
    dateCreate: string
    type: string
    entityLink: Record<string, unknown>
    permissions: Record<string, string>
    textFieldEnabled: boolean
    backgroundId: number | null
    messageType: string
    isNew: boolean
  }>
  userBlockChat: Record<string, Record<string, boolean>>
  userInChat: Record<string, number[]>
  files: Record<string, {
    id: number
    chatid: number
    date: string
    type: string
    name: string
    extension: string
    size: number
    status: string
    progress: number
    authorid: number
    authorname: string
    urlpreview: string
    urlshow: string
    urldownload: string
  }>
  nextId: number | null
  nextDate: number | null
  hasNextPage: boolean
}
