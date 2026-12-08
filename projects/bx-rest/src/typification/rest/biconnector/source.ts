import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestBiconnectorSourceError {
  error: string
  error_description: string
}

/** Параметры biconnector.source.add. */
export interface iBXRestParamBiconnectorSourceAdd {
  fields: {
    title: string
    description?: string
    active?: boolean
    connectorId: number
    settings: {
      login?: string
      password?: string
      [field: string]: unknown
    }
  }
}

/** Результат biconnector.source.add. */
export type iBXRestBiconnectorSourceAddResult = {
  id: number
} | {
  error: iBXRestBiconnectorSourceError
}

/** Параметры biconnector.source.delete. */
export interface iBXRestParamBiconnectorSourceDelete {
  id: number
}

/** Результат biconnector.source.delete. */
export type iBXRestBiconnectorSourceDeleteResult = boolean | {
  error: iBXRestBiconnectorSourceError
}

/** Результат biconnector.source.fields. */
export type iBXRestBiconnectorSourceFieldsResult = {
  fields: {
    title: string
    type: string
    isRequired: boolean
    isReadOnly: boolean
    isImmutable: boolean
    isMultiple: boolean
  }[]
} | {
  error: iBXRestBiconnectorSourceError
}

/** Результат biconnector.source.get. */
export type iBXRestBiconnectorSourceGetResult = {
  item: {
    connection: {
      active: boolean
      code: string
      createdById: number
      dateCreate: string | null
      dateUpdate: string | null
      description: string
      id: number
      title: string
      type: string
      updatedById: number
    }
    connectorId: number
    settings: {
      code: string
      id: number
      name: string
      type: string
      value: string
    }[]
  }
} | {
  error: iBXRestBiconnectorSourceError
}

/** Параметры biconnector.source.list. */
export interface iBXRestParamBiconnectorSourceList {
  select?: string[]
  filter?: {
    '%=title'?: string
    '!description'?: string
    '@connectorId'?: number[]
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  page?: number
}

/** Результат biconnector.source.list. */
export type iBXRestBiconnectorSourceListResult = {
  id: number
  title: string
  active: boolean
  description: string
}[] | {
  error: iBXRestBiconnectorSourceError
}

/** Параметры biconnector.source.update. */
export interface iBXRestParamBiconnectorSourceUpdate {
  id: number
  fields: {
    title: string
    description?: string
    active?: boolean
    settings?: {
      login?: string
      password?: string
      [field: string]: unknown
    }
  }
}
