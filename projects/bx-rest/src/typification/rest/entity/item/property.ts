/** Параметры entity.item.property.add. */
export interface iBXRestParamEntityItemPropertyAdd {
  ENTITY: string
  NAME: string
  PROPERTY: string
  TYPE?: 'S' | 'N' | 'F'
  SORT?: number
}

/** Параметры entity.item.property.delete. */
export interface iBXRestParamEntityItemPropertyDelete {
  ENTITY: string
  PROPERTY: string
}

/** Результат entity.item.property.get. */
export type iBXRestEntityItemPropertyGetResult = {
  NAME: string
  PROPERTY: string
  SORT: string
  TYPE: string
}[] | {
  PROPERTY: string
  NAME: string
  TYPE: string
  SORT: string
}

/** Параметры entity.item.property.update. */
export interface iBXRestParamEntityItemPropertyUpdate {
  ENTITY: string
  PROPERTY: string
  PROPERTY_NEW?: string
  NAME?: string
  TYPE?: 'S' | 'N'
  SORT?: number
}
