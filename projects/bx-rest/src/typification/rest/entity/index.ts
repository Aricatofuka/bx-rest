/** Параметры методов, обращающихся к конкретному хранилищу. */
export interface iBXRestParamEntityScoped {
  ENTITY: string
}

/** Уровни доступа с ключами `U<id>`, `G<id>`, `AU` и другими кодами Битрикс24. */
export type iBXRestEntityAccess = Record<string, 'R' | 'W' | 'X'>

/** Параметры entity.add. */
export interface iBXRestParamEntityAdd extends iBXRestParamEntityScoped {
  NAME: string
  ACCESS?: iBXRestEntityAccess
}

/** Параметры entity.delete. */
export interface iBXRestParamEntityDelete {
  ENTITY: string
}

/** Параметры entity.get. */
export interface iBXRestParamEntityGet {
  ENTITY?: string
}

/** Результат entity.get. */
export type iBXRestEntityGetResult = {
  ENTITY: string
  IBLOCK_TYPE_ID: string
  ID: string
  NAME: string
} | {
  ID: string
  IBLOCK_TYPE_ID: string
  ENTITY: string
  NAME: string
}[]

/** Параметры entity.rights. */
export interface iBXRestParamEntityRights extends iBXRestParamEntityScoped {
  ACCESS?: iBXRestEntityAccess
}

/** Результат entity.rights. */
export type iBXRestEntityRightsResult = Record<string, string> | null | {
  U1: string
  AU: string
  U577: string
}

/** Параметры entity.update. */
export interface iBXRestParamEntityUpdate extends iBXRestParamEntityScoped {
  NAME?: string
  ENTITY_NEW?: string
  ACCESS?: iBXRestEntityAccess
}
