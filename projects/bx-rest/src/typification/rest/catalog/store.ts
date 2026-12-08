import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestCatalogStoreImageId {
  id: number
  url: string
}

export interface iBXRestCatalogStore {
  active: string
  address: string
  code: string | null
  dateCreate: string
  dateModify: string
  description: string | null
  email: string | null
  gpsN: number | null
  gpsS: number | null
  id: number
  imageId: iBXRestCatalogStoreImageId | null
  issuingCenter: string
  modifiedBy: number
  phone: string | null
  schedule: string | null
  sort: number | null
  title: string | null
  userId: number
  xmlId: string | null
}

/** Параметры catalog.store.add. */
export interface iBXRestParamCatalogStoreAdd {
  fields: {
    address: string
    title?: string
    active?: string
    description?: string
    gpsN?: number
    gpsS?: number
    phone?: string
    schedule?: string
    email?: string
    issuingCenter?: string
    sort?: number
    code?: string
    xmlId?: string
  }
}

/** Результат catalog.store.add. */
export interface iBXRestCatalogStoreAddResult {
  store: iBXRestCatalogStore
}

/** Результат catalog.store.get. */
export interface iBXRestCatalogStoreGetResult {
  store: {
    active: string
    address: string
    code: string | null
    dateCreate: string
    dateModify: string
    description: string | null
    email: string | null
    gpsN: number | null
    gpsS: number | null
    id: number
    imageId: iBXRestCatalogStoreImageId | null
    issuingCenter: string
    modifiedBy: number | null
    phone: string | null
    schedule: string | null
    sort: number | null
    title: string | null
    userId: number | null
    xmlId: string | null
  }
}

/** Результат catalog.store.getFields. */
export interface iBXRestCatalogStoreGetFieldsResult {
  store: Record<string, iBXRestFieldMetadata>
}

/** Параметры catalog.store.list. */
export interface iBXRestParamCatalogStoreList {
  select?: string[]
  filter?: {
    active?: string
    '>=sort'?: number
    '%code'?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат catalog.store.list. */
export interface iBXRestCatalogStoreListResult {
  stores: {
    active?: string
    address?: string
    code?: string | null
    dateCreate?: string
    dateModify?: string
    description?: string | null
    email?: string | null
    gpsN?: number | null
    gpsS?: number | null
    id?: number
    imageId?: iBXRestCatalogStoreImageId | null
    issuingCenter?: string
    modifiedBy?: number | null
    phone?: string | null
    schedule?: string | null
    sort?: number | null
    title?: string | null
    userId?: number | null
    xmlId?: string | null
  }[]
}

/** Параметры catalog.store.update. */
export interface iBXRestParamCatalogStoreUpdate {
  id: number
  fields: {
    address?: string
    title?: string
    active?: string
    description?: string
    gpsN?: number
    gpsS?: number
    phone?: string
    schedule?: string
    email?: string
    issuingCenter?: string
    sort?: number
    code?: string
    xmlId?: string
  }
}
