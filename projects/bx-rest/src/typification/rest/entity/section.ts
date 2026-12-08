import type { iBXRestYesNo } from '../base/yes-no'

/** Параметры entity.section.add. */
export interface iBXRestParamEntitySectionAdd {
  ENTITY: string
  NAME: string
  SECTION?: number
  ACTIVE?: string
  SORT?: number
  CODE?: string
  DESCRIPTION?: string
  PICTURE?: string[]
  DETAIL_PICTURE?: string[]
  [field: `UF_${string}`]: unknown
}

/** Параметры entity.section.delete. */
export interface iBXRestParamEntitySectionDelete {
  ENTITY: string
  ID: number
}

/** Результат entity.section.get. */
export type iBXRestEntitySectionGetResult = {
  ACTIVE: iBXRestYesNo
  CODE: string | null
  CREATED_BY: string
  DATE_CREATE: string
  DEPTH_LEVEL: string
  DESCRIPTION: string | null
  DETAIL_PICTURE: string | null
  ENTITY: string
  ID: string
  LEFT_MARGIN: string
  MODIFIED_BY: string
  NAME: string
  PICTURE: string | null
  RIGHT_MARGIN: string
  SECTION: string | null
  SORT: string
  TIMESTAMP_X: string
}[]

/** Параметры entity.section.update. */
export interface iBXRestParamEntitySectionUpdate {
  ENTITY: string
  ID: number
  NAME?: string
  SECTION?: number
  ACTIVE?: string
  SORT?: number
  CODE?: string
  DESCRIPTION?: string
  PICTURE?: string[]
  DETAIL_PICTURE?: string[]
  [field: `UF_${string}`]: unknown
}
