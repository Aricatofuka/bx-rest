import type { iBXRestCatalogPropertyValue } from '../../catalog'
export interface iBXRestCatalogProductSkuDetailPicture {
  id: string
  url: string
  urlMachine: string
}

export interface iBXRestCatalogProductSku {
  active: string
  available: string
  bundle: string
  code: string | null
  createdBy: number
  dateActiveFrom: string | null
  dateActiveTo: string | null
  dateCreate: string
  detailPicture: iBXRestCatalogProductSkuDetailPicture | null
  detailText: string | null
  detailTextType: string
  iblockId: number
  iblockSection: number[] | null
  iblockSectionId: number | null
  id: number
  modifiedBy: number
  name: string
  previewPicture: iBXRestCatalogProductSkuDetailPicture | null
  previewText: string | null
  previewTextType: string
  sort: number | null
  timestampX: string
  type: number
  xmlId: string | null
  [property: `property${number}`]: unknown
}

/** Параметры catalog.product.sku.add. */
export interface iBXRestParamCatalogProductSkuAdd {
  fields: {
    iblockId: number
    name: string
    active?: string
    code?: string
    xmlId?: string
    sort?: number
    iblockSectionId?: number
    iblockSection?: number[]
    previewText?: string
    previewTextType?: string
    detailText?: string
    detailTextType?: string
    previewPicture?: Record<string, unknown>
    detailPicture?: Record<string, unknown>
    createdBy?: number
    modifiedBy?: number
    [property: `property${number}`]: iBXRestCatalogPropertyValue | iBXRestCatalogPropertyValue[]
  }
}

/** Результат catalog.product.sku.add. */
export interface iBXRestCatalogProductSkuAddResult {
  sku: iBXRestCatalogProductSku
}

/** Параметры catalog.product.sku.download. */
export interface iBXRestParamCatalogProductSkuDownload {
  fields: {
    fileId: number
    productId: number
    fieldName: string
  }
}

/** Результат catalog.product.sku.get. */
export interface iBXRestCatalogProductSkuGetResult {
  sku: iBXRestCatalogProductSku | []
}

/** Результат catalog.product.sku.getFieldsByFilter. */
export interface iBXRestCatalogProductSkuGetFieldsByFilterResult {
  sku: Record<string, {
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

/** Результат catalog.product.sku.list. */
export interface iBXRestCatalogProductSkuListResult {
  units: {
    active?: string
    code?: string | null
    iblockId?: number
    iblockSectionId?: number | null
    id?: number
    name?: string
    sort?: number | null
    [property: `property${number}`]: unknown
  }[]
}

/** Параметры catalog.product.sku.update. */
export interface iBXRestParamCatalogProductSkuUpdate {
  id: number
  fields: {
    iblockId?: number
    name?: string
    active?: string
    code?: string
    xmlId?: string
    sort?: number
    iblockSectionId?: number
    iblockSection?: number[]
    previewText?: string
    previewTextType?: string
    detailText?: string
    detailTextType?: string
    previewPicture?: Record<string, unknown>
    detailPicture?: Record<string, unknown>
    createdBy?: number
    modifiedBy?: number
    [property: `property${number}`]: iBXRestCatalogPropertyValue | iBXRestCatalogPropertyValue[]
  }
}
