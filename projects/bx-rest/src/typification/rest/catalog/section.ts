import type { iBXRestFieldMetadata } from '../base/field-metadata'

export interface iBXRestCatalogSection {
  active: string
  code: string | null
  description: string
  descriptionType: string
  iblockId: number
  iblockSectionId: number | null
  id: number
  name: string
  sort: number
  xmlId: string | null
}

/** Параметры catalog.section.add. */
export interface iBXRestParamCatalogSectionAdd {
  fields: {
    name?: string
    iblockId?: number
    iblockSectionId?: number
    sort?: string
    active?: string
    code?: string
    xmlId?: string
    description?: string
    descriptionType?: string
    [field: string]: unknown
  }
}

/** Результат catalog.section.add. */
export interface iBXRestCatalogSectionAddResult {
  section: iBXRestCatalogSection
}

/** Результат catalog.section.get. */
export interface iBXRestCatalogSectionGetResult {
  section: {
    active: string
    code: string | null
    description: string | null
    descriptionType: string
    iblockId: number
    iblockSectionId: number | null
    id: number
    name: string
    sort: number
    xmlId: string | null
  }
}

/** Результат catalog.section.getFields. */
export interface iBXRestCatalogSectionGetFieldsResult {
  section: Record<string, iBXRestFieldMetadata>
}

/** Результат catalog.section.list. */
export interface iBXRestCatalogSectionListResult {
  sections: {
    active?: string
    code?: string | null
    description?: string | null
    descriptionType?: string
    iblockId?: number
    iblockSectionId?: number | null
    id?: number
    name?: string
    sort?: number
    xmlId?: string | null
  }[]
}

/** Параметры catalog.section.update. */
export interface iBXRestParamCatalogSectionUpdate {
  id: number
  fields: {
    iblockId?: number
    name?: string
    description?: string
    descriptionType?: string
    [field: string]: unknown
  }
}
