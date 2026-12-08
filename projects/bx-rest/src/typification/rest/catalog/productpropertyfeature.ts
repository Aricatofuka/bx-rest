import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestCatalogProductpropertyfeatureProductPropertyFeature {
  featureId: string
  id: number
  isEnabled: string
  moduleId: string
  propertyId: number
}

/** Параметры catalog.productPropertyFeature.add. */
export interface iBXRestParamCatalogProductPropertyFeatureAdd {
  fields: {
    propertyId: number
    moduleId: string
    featureId: string
    isEnabled: string
  }
}

/** Результат catalog.productPropertyFeature.add. */
export interface iBXRestCatalogProductPropertyFeatureAddResult {
  productPropertyFeature: iBXRestCatalogProductpropertyfeatureProductPropertyFeature
}

/** Параметры catalog.productPropertyFeature.getAvailableFeaturesByProperty. */
export interface iBXRestParamCatalogProductPropertyFeatureGetAvailableFeaturesByProperty {
  propertyId: number
}

/** Результат catalog.productPropertyFeature.getAvailableFeaturesByProperty. */
export interface iBXRestCatalogProductPropertyFeatureGetAvailableFeaturesByPropertyResult {
  features: {
    featureId: string
    featureName: string
    moduleId: string
  }[]
}

/** Результат catalog.productPropertyFeature.getFields. */
export interface iBXRestCatalogProductPropertyFeatureGetFieldsResult {
  productPropertyFeature: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.productPropertyFeature.list. */
export interface iBXRestParamCatalogProductPropertyFeatureList {
  select?: string[]
  filter?: {
    propertyId?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.productPropertyFeature.list. */
export interface iBXRestCatalogProductPropertyFeatureListResult {
  productPropertyFeatures: {
    featureId?: string
    id?: number
    isEnabled?: string
    moduleId?: string
    propertyId?: number
  }[]
}

/** Параметры catalog.productPropertyFeature.update. */
export interface iBXRestParamCatalogProductPropertyFeatureUpdate {
  id: number
  fields: {
    propertyId: number
    moduleId: string
    featureId: string
    isEnabled: string
  }
}
