/**
 * Файл для возможности импорта интерфейсов модуля im в локальные проекты
 */
// chat
export * from './im/chat/add'
export * from './im/chat/get'
export * from './im/chat/leave'
export * from './im/chat/mute'
export * from './im/chat/setOwner'
export * from './im/chat/updateAvatar'
export * from './im/chat/updateColor'
export * from './im/chat/updateTitle'
export * from './im/chat/user/add'
export * from './im/chat/user/delete'
export * from './im/chat/user/list'

// counters
export * from './im/counters/get'

// dialog
export * from './im/dialog/get'
export * from './im/dialog/messages/get'
export * from './im/dialog/read'
export * from './im/dialog/recent/get'
export * from './im/dialog/recent/list'
export * from './im/dialog/recent/unread'
export * from './im/dialog/unread'
export * from './im/dialog/user/get'
export * from './im/dialog/writing'

// user
export * from './im/user/get'
export * from './im/user/list/get'
export * from './im/user/status/get'
export * from './im/user/status/idle'
export * from './im/user/status/set'

// additional current methods
export * from './im/operations'

export type * from './im/v2/chat/bot'
export type * from './im/v2/event'
export type * from './im/v2/file'
