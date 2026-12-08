import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSalePropertyrelationPropertyRelation {
  entityId: number
  entityType: string
  propertyId: number
}

/** Параметры sale.propertyRelation.add. */
export interface iBXRestParamSalePropertyRelationAdd {
  fields: iBXRestSalePropertyrelationPropertyRelation
}

/** Результат sale.propertyRelation.add. */
export interface iBXRestSalePropertyRelationAddResult {
  propertyRelation: iBXRestSalePropertyrelationPropertyRelation
}

/** Результат sale.propertyRelation.getFields. */
export interface iBXRestSalePropertyRelationGetFieldsResult {
  propertyRelation: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.propertyRelation.list. */
export interface iBXRestParamSalePropertyRelationList {
  select?: string[]
  filter?: {
    entityId?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.propertyRelation.list. */
export interface iBXRestSalePropertyRelationListResult {
  propertyRelations: {
    entityId?: number
    entityType?: string
    propertyId?: number
  }[]
}
