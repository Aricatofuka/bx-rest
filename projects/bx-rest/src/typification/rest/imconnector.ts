/** Parameters for `imconnector.status`. */
export interface iBXRestParamImConnectorStatus {
  CONNECTOR: string
  LINE?: number | string
}

export type * from './imconnector/chat/name'
export type * from './imconnector/connector/data'
export type * from './imconnector/delete'
export type * from './imconnector/index'
export type * from './imconnector/send'
export type * from './imconnector/send/status'
export type * from './imconnector/update'
