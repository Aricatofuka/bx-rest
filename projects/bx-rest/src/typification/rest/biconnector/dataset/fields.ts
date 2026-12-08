/** Параметры biconnector.dataset.fields.update. */
export interface iBXRestParamBiconnectorDatasetFieldsUpdate {
  id: number
  add?: {
    type?: string
    name?: string
    externalCode?: string
    [field: string]: unknown
  }[]
  update?: {
    id?: number
    visible?: boolean
    [field: string]: unknown
  }[]
  delete?: number[]
}

/** Результат biconnector.dataset.fields.update. */
export type iBXRestBiconnectorDatasetFieldsUpdateResult = boolean | {
  error: {
    error: string
    error_description: string
  }
}
