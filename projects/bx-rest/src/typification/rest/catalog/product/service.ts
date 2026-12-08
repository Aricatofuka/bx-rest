import type { iBXRestCatalogPropertyValue } from '../../catalog'
export interface iBXRestCatalogProductServiceDetailPicture {
  id: string
  url: string
  urlMachine: string
}

/** Параметры catalog.product.service.add. */
export interface iBXRestParamCatalogProductServiceAdd {
  fields: {
    iblockId: number
    name: string
    active?: string
    code?: string
    xmlId?: string
    sort?: number
    createdBy?: number
    modifiedBy?: number
    dateActiveFrom?: string
    dateActiveTo?: string
    iblockSectionId?: number
    measure?: number
    previewText?: string
    previewTextType?: string
    detailText?: string
    detailTextType?: string
    previewPicture?: {
      fileData: [string, string]
    }
    detailPicture?: Record<string, unknown>
    vatId?: number
    vatIncluded?: string
    [property: `property${number}`]: iBXRestCatalogPropertyValue | iBXRestCatalogPropertyValue[]
  }
}

/** Результат catalog.product.service.add. */
export interface iBXRestCatalogProductServiceAddResult {
  service: {
    active: string
    code: string | null
    dateCreate: string
    detailPicture: iBXRestCatalogProductServiceDetailPicture | null
    iblockId: number
    id: number
    measure: number | null
    name: string
    previewPicture: iBXRestCatalogProductServiceDetailPicture | null
    previewText: string | null
    sort: number
    timestampX: string
    type: number
    vatId: number | null
    vatIncluded: string
    xmlId: string
    available?: string
    bundle?: string
    createdBy?: number
    dateActiveFrom?: null
    dateActiveTo?: null
    detailText?: string
    detailTextType?: string
    iblockSection?: null
    iblockSectionId?: null
    modifiedBy?: number
    previewTextType?: string
    [property: `property${number}`]: unknown
  }
}

/** Параметры catalog.product.service.download. */
export interface iBXRestParamCatalogProductServiceDownload {
  fields: {
    fileId: number
    productId: number
    fieldName: string
  }
}

/** Результат catalog.product.service.get. */
export interface iBXRestCatalogProductServiceGetResult {
  service: {
    active: string
    available: string
    bundle: string
    code: string
    createdBy: number
    dateActiveFrom: string | null
    dateActiveTo: string | null
    dateCreate: string | null
    detailPicture: iBXRestCatalogProductServiceDetailPicture | null
    detailText: string | null
    detailTextType: string
    iblockId: number
    iblockSectionId: number | null
    id: number
    modifiedBy: number
    name: string
    previewPicture: iBXRestCatalogProductServiceDetailPicture | null
    previewText: string | null
    previewTextType: string
    sort: number
    timestampX: string | null
    type: number
    vatId: number | null
    vatIncluded: string
    xmlId: string | null
    iblockSection?: null
    measure?: number
    [property: `property${number}`]: unknown
  }
}

/** Результат catalog.product.service.getFieldsByFilter. */
export interface iBXRestCatalogProductServiceGetFieldsByFilterResult {
  service: Record<string, {
    isImmutable: boolean
    isReadOnly: boolean
    isRequired: boolean
    name: string
    type: string
    isDynamic?: boolean
    isMultiple?: boolean
    propertyType?: string
    userType?: string | null
  }>
}

/** Результат catalog.product.service.list. */
export interface iBXRestCatalogProductServiceListResult {
  services: {
    active?: string
    available?: string
    bundle?: string
    code?: string
    createdBy?: number
    dateActiveFrom?: string | null
    dateActiveTo?: string | null
    dateCreate?: string | null
    detailPicture?: iBXRestCatalogProductServiceDetailPicture | null
    detailText?: string | null
    detailTextType?: string
    iblockId?: number
    iblockSectionId?: number | null
    id?: number
    modifiedBy?: number
    name?: string
    previewPicture?: iBXRestCatalogProductServiceDetailPicture | null
    previewText?: string | null
    previewTextType?: string
    sort?: number
    timestampX?: string | null
    type?: number
    vatId?: number
    vatIncluded?: string
    xmlId?: string
    iblockSection?: null
    measure?: number
    [property: `property${number}`]: unknown
  }[]
}

/** Параметры catalog.product.service.update. */
export interface iBXRestParamCatalogProductServiceUpdate {
  id: number
  fields: {
    name?: string
    active?: string
    code?: string
    xmlId?: string
    sort?: number
    createdBy?: number
    modifiedBy?: number
    dateActiveFrom?: string
    dateActiveTo?: string
    dateCreate?: string
    iblockSectionId?: number
    iblockSection?: number[]
    measure?: number
    previewText?: string
    previewTextType?: string
    previewPicture?: Record<string, unknown>
    detailText?: string
    detailTextType?: string
    detailPicture?: {
      fileData: [string, string]
    }
    vatId?: number
    vatIncluded?: string
    [property: `property${number}`]: iBXRestCatalogPropertyValue | iBXRestCatalogPropertyValue[]
  }
}

/** Результат catalog.product.service.update. */
export interface iBXRestCatalogProductServiceUpdateResult {
  service: {
    active: string
    code: string | null
    dateCreate: string
    detailPicture: iBXRestCatalogProductServiceDetailPicture | null
    iblockId: number
    iblockSection: number[] | null
    iblockSectionId: number | null
    id: number
    name: string
    previewPicture: iBXRestCatalogProductServiceDetailPicture | null
    timestampX: string
    xmlId: string
    available?: string
    bundle?: string
    createdBy?: number
    dateActiveFrom?: null
    dateActiveTo?: null
    detailText?: null
    detailTextType?: string
    measure?: null
    modifiedBy?: number
    previewText?: string
    previewTextType?: string
    sort?: number
    type?: number
    vatId?: null
    vatIncluded?: string
    [property: `property${number}`]: unknown
  }
}
