import type { iBXRestYesNo } from '../base/yes-no'
import type { iBXRestParamSort } from '../base/sort'

/** Результат catalog.productPropertySection.get. */
export interface iBXRestCatalogProductPropertySectionGetResult {
  productPropertySection: {
    displayExpanded: iBXRestYesNo | null
    displayType: string | null
    filterHint: string | null
    propertyId: number
    smartFilter: iBXRestYesNo | null
  }
}

/** Параметры catalog.productPropertySection.list. */
export interface iBXRestParamCatalogProductPropertySectionList {
  select?: string[]
  filter?: {
    propertyId?: number
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.productPropertySection.list. */
export interface iBXRestCatalogProductPropertySectionListResult {
  productPropertySections: {
    displayExpanded?: iBXRestYesNo | null
    displayType?: string | null
    filterHint?: string | null
    propertyId?: number
    smartFilter?: iBXRestYesNo | null
  }[]
}

/** Параметры catalog.productPropertySection.set. */
export interface iBXRestParamCatalogProductPropertySectionSet {
  propertyId: number
  fields: {
    smartFilter?: iBXRestYesNo
    displayType?: string
    displayExpanded?: iBXRestYesNo
    filterHint?: string
  }
}

/** Результат catalog.productPropertySection.set. */
export interface iBXRestCatalogProductPropertySectionSetResult {
  productPropertySection: {
    displayExpanded: iBXRestYesNo | null
    displayType: string | null
    filterHint: string | null
    iblockId: string
    propertyId: string
    sectionId: string
    smartFilter: iBXRestYesNo | null
  }
}
