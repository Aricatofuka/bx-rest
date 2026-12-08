import type { iBXRestParamEntityScoped } from './entity/index'

export interface iBXRestParamEntityItemGet extends iBXRestParamEntityScoped {
  SORT?: Record<string, 'ASC' | 'DESC'>
  FILTER?: Record<string, unknown>
  start?: number
}

export interface iBXRestParamEntitySectionGet extends iBXRestParamEntityScoped {
  SORT?: Record<string, 'ASC' | 'DESC'>
  FILTER?: Record<string, unknown>
  start?: number
}

export interface iBXRestParamEntityItemPropertyGet extends iBXRestParamEntityScoped {
  PROPERTY?: string
}

export type * from './entity/index'
export type * from './entity/item'
export type * from './entity/item/property'
export type * from './entity/section'
