/** Параметры entity.item.add. */
export interface iBXRestParamEntityItemAdd {
  ENTITY: string
  NAME: string
  PREVIEW_TEXT?: string
  DETAIL_TEXT?: string
  CODE?: string
  SORT?: number
  ACTIVE?: string
  PROPERTY_VALUES?: Record<string, unknown>
  SECTION?: number
  DATE_ACTIVE_FROM?: string
  DATE_ACTIVE_TO?: string
  PREVIEW_PICTURE?: unknown
  DETAIL_PICTURE?: unknown
}

/** Параметры entity.item.delete. */
export interface iBXRestParamEntityItemDelete {
  ENTITY: string
  ID: number
}

/** Результат entity.item.get. */
export type iBXRestEntityItemGetResult = {
  ACTIVE?: string
  CODE?: string | null
  CREATED_BY?: string
  DATE_ACTIVE_FROM?: string
  DATE_ACTIVE_TO?: string
  DATE_CREATE?: string
  DETAIL_PICTURE?: string | null
  DETAIL_TEXT?: string | null
  ENTITY?: string
  ID: string
  MODIFIED_BY?: string
  NAME: string
  PREVIEW_PICTURE?: string | null
  PREVIEW_TEXT?: string | null
  PROPERTY_VALUES?: Record<string, string>
  SECTION?: string | null
  SORT?: string
  TIMESTAMP_X?: string
}[]

/** Параметры entity.item.update. */
export interface iBXRestParamEntityItemUpdate {
  ENTITY: string
  ID: number
  NAME?: string
  PREVIEW_TEXT?: string
  DETAIL_TEXT?: string
  CODE?: string
  SORT?: number
  ACTIVE?: string
  PROPERTY_VALUES?: Record<string, unknown>
  SECTION?: number
  DATE_ACTIVE_FROM?: string
  DATE_ACTIVE_TO?: string
  PREVIEW_PICTURE?: unknown
  DETAIL_PICTURE?: unknown
}
