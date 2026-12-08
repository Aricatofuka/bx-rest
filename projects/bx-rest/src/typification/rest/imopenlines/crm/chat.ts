/** Параметры imopenlines.crm.chat.get. */
export interface iBXRestParamImopenlinesCrmChatGet {
  CRM_ENTITY_TYPE: string
  CRM_ENTITY: number
  ACTIVE_ONLY?: string
}

/** Результат imopenlines.crm.chat.get. */
export type iBXRestImopenlinesCrmChatGetResult = {
  CHAT_ID: string
  CONNECTOR_ID: string
  CONNECTOR_TITLE: string
}[]

/** Параметры imopenlines.crm.chat.getLastId. */
export interface iBXRestParamImopenlinesCrmChatGetLastId {
  CRM_ENTITY_TYPE: string
  CRM_ENTITY: number
}
