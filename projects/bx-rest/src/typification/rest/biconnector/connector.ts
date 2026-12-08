import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestBiconnectorConnectorError {
  error: string
  error_description: string
}

export interface iBXRestBiconnectorConnectorSettings {
  code: string
  name: string
  type: string
}

/** Параметры biconnector.connector.add. */
export interface iBXRestParamBiconnectorConnectorAdd {
  fields: {
    title: string
    logo: string
    description?: string
    urlCheck: string
    urlTableList: string
    urlTableDescription: string
    urlData: string
    settings: iBXRestBiconnectorConnectorSettings[]
    supportMapping?: boolean
    sourceCode?: string
    sort?: number
  }
}

/** Результат biconnector.connector.add. */
export type iBXRestBiconnectorConnectorAddResult = {
  id: number
} | {
  error: iBXRestBiconnectorConnectorError
}

/** Параметры biconnector.connector.delete. */
export interface iBXRestParamBiconnectorConnectorDelete {
  id: number
}

/** Результат biconnector.connector.delete. */
export type iBXRestBiconnectorConnectorDeleteResult = boolean | {
  error: iBXRestBiconnectorConnectorError
}

/** Результат biconnector.connector.fields. */
export type iBXRestBiconnectorConnectorFieldsResult = {
  fields: {
    title: string
    type: string
    isRequired: boolean
    isReadOnly: boolean
    isImmutable: boolean
    isMultiple: boolean
  }[]
} | {
  error: iBXRestBiconnectorConnectorError
}

/** Результат biconnector.connector.get. */
export type iBXRestBiconnectorConnectorGetResult = {
  item: {
    id: number
    title: string
    dateCreate: string
    logo: string
    description: string
    sort: number
    urlCheck: string
    settings: iBXRestBiconnectorConnectorSettings[]
    urlData: string
    urlTableList: string
    urlTableDescription: string
    supportMapping: boolean
    sourceCode: string
  }
} | {
  error: iBXRestBiconnectorConnectorError
}

/** Параметры biconnector.connector.list. */
export interface iBXRestParamBiconnectorConnectorList {
  select?: string[]
  filter?: {
    '%=title'?: string
    '!description'?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  page?: number
}

/** Результат biconnector.connector.list. */
export type iBXRestBiconnectorConnectorListResult = {
  dateCreate: string | null
  id: number
  title: string
  urlCheck: string
}[] | {
  error: iBXRestBiconnectorConnectorError
}

/** Параметры biconnector.connector.update. */
export interface iBXRestParamBiconnectorConnectorUpdate {
  id: number
  fields: {
    title?: string
    logo?: string
    description?: string
    urlCheck?: string
    urlTableList?: string
    urlTableDescription?: string
    urlData?: string
    settings?: iBXRestBiconnectorConnectorSettings[]
    supportMapping?: boolean
    sourceCode?: string
    sort?: number
  }
}
