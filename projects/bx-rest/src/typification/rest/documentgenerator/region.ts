export interface iBXRestDocumentgeneratorRegion {
  formatDate: string
  formatDatetime: string
  formatName: string
  id: string
  languageId: string
  phrases: Record<string, string>
  title: string
}

/** Параметры documentgenerator.region.add. */
export interface iBXRestParamDocumentgeneratorRegionAdd {
  fields: {
    title: string
    languageId?: string
    formatDate?: string
    formatDatetime?: string
    formatName?: string
    phrases?: {
      TAX_INCLUDED?: string
      TAX_NOT_INCLUDED?: string
      [field: string]: unknown
    }
  }
}

/** Результат documentgenerator.region.add. */
export interface iBXRestDocumentgeneratorRegionAddResult {
  region: iBXRestDocumentgeneratorRegion
}

/** Параметры documentgenerator.region.delete. */
export interface iBXRestParamDocumentgeneratorRegionDelete {
  id: number
}

/** Параметры documentgenerator.region.get. */
export interface iBXRestParamDocumentgeneratorRegionGet {
  id: string
}

/** Результат documentgenerator.region.list. */
export interface iBXRestDocumentgeneratorRegionListResult {
  regions: Record<string, {
    id?: string
    code: string
    title: string
    languageId: string
    formatDate?: string
    formatDatetime?: string
    formatName?: string
  }>
}

/** Параметры documentgenerator.region.update. */
export interface iBXRestParamDocumentgeneratorRegionUpdate {
  id: number
  fields: {
    title?: string
    languageId?: string
    formatDate?: string
    formatDatetime?: string
    formatName?: string
    phrases?: {
      TAX_INCLUDED?: string
      [field: string]: unknown
    }
  }
}
