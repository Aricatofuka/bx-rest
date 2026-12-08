import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestBiconnectorDatasetError {
  error: string
  error_description: string
}

/** Результат biconnector.dataset.fields. */
export type iBXRestBiconnectorDatasetFieldsResult = {
  fields: {
    title: string
    type: string
    isRequired: boolean
    isReadOnly: boolean
    isImmutable: boolean
    isMultiple: boolean
  }[]
} | {
  error: iBXRestBiconnectorDatasetError
}

/** Параметры biconnector.dataset.add. */
export interface iBXRestParamBiconnectorDatasetAdd {
  fields: {
    name: string
    externalName: string
    externalCode: string
    sourceId: number
    verboseName?: string
    description?: string
    tableGroupIds?: unknown[]
    fields: {
      name: string
      externalCode: string
      type: string
      description?: string
    }[]
  }
}

/** Результат biconnector.dataset.add. */
export type iBXRestBiconnectorDatasetAddResult = {
  id: number
} | {
  error: iBXRestBiconnectorDatasetError
}

/** Параметры biconnector.dataset.delete. */
export interface iBXRestParamBiconnectorDatasetDelete {
  id: number
}

/** Результат biconnector.dataset.delete. */
export type iBXRestBiconnectorDatasetDeleteResult = boolean | {
  error: iBXRestBiconnectorDatasetError
}

/** Результат biconnector.dataset.get. */
export type iBXRestBiconnectorDatasetGetResult = {
  item: {
    createdById: number
    csvDelimiter: string
    csvEncoding: string
    csvHasHeaders: boolean
    dateCreate: string
    dateUpdate: string
    description: string
    externalCode: string
    externalId: number
    externalName: string
    fields: {
      datasetId: number
      description: string
      externalCode: string
      id: number
      name: string
      type: string
      visible: boolean
    }[]
    id: number
    name: string
    type: string
    updatedById: number
    verboseName?: string
  }
} | {
  error: iBXRestBiconnectorDatasetError
}

/** Параметры biconnector.dataset.list. */
export interface iBXRestParamBiconnectorDatasetList {
  select?: string[]
  filter?: {
    '%=name'?: string
    '!description'?: string
    '@sourceId'?: number[]
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  page?: number
}

/** Результат biconnector.dataset.list. */
export type iBXRestBiconnectorDatasetListResult = {
  id: number
  name: string
  description: string
}[] | {
  error: iBXRestBiconnectorDatasetError
}

/** Параметры biconnector.dataset.update. */
export interface iBXRestParamBiconnectorDatasetUpdate {
  id: number
  fields: {
    verboseName?: string
    description?: string
    tableGroupIds?: unknown[]
  }
}
