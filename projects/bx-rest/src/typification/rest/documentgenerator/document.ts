import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestDocumentgeneratorDocument {
  createdBy: string
  createTime: string
  downloadUrl: string
  downloadUrlMachine: string
  emailDiskFile: number
  id: string
  imageUrl: string | null
  imageUrlMachine: string | null
  isTransformationError: boolean
  number: string
  pdfUrl: string | null
  pdfUrlMachine: string | null
  printUrl: string | null
  printUrlMachine: string | null
  provider: string
  publicUrl: string | null
  publicUrlView: {
    time: string
  } | null
  pullTag: string
  stampsEnabled: boolean
  templateId: string
  title: string
  updatedBy: number | null
  updateTime: string
  value: string
  values: Record<string, string | boolean>
}

/** Параметры documentgenerator.document.add. */
export interface iBXRestParamDocumentgeneratorDocumentAdd {
  templateId: number
  providerClassName?: string
  value: string
  values?: {
    DocumentNumber?: string
    CurrentDate?: string
    ClientName?: string
    ClientPhone?: string
    Total?: string
    Comment?: string
    UserName?: string
    [field: string]: unknown
  }
  stampsEnabled?: number
  fields?: {
    TYPE?: string
    FORMAT?: Record<string, unknown>
    PROVIDER?: string
    TITLE?: string
    CurrentDate?: {
      TYPE?: string
      FORMAT?: {
        format?: string
      }
      TITLE?: string
    }
  }
}

/** Результат documentgenerator.document.add. */
export interface iBXRestDocumentgeneratorDocumentAddResult {
  document: {
    createdBy: number
    createTime: string
    downloadUrl: string
    downloadUrlMachine: string
    emailDiskFile: number
    id: number
    isTransformationError: boolean
    number: string
    provider: string
    publicUrl: string | null
    pullTag: string
    stampsEnabled: boolean
    templateId: string
    title: string
    updatedBy: number | null
    updateTime: string
    value: string
    values: Record<string, unknown>
  }
}

/** Параметры documentgenerator.document.delete. */
export interface iBXRestParamDocumentgeneratorDocumentDelete {
  id: number
}

/** Параметры documentgenerator.document.enablepublicurl. */
export interface iBXRestParamDocumentgeneratorDocumentEnablepublicurl {
  id: number
  status?: number
}

/** Результат documentgenerator.document.enablepublicurl. */
export interface iBXRestDocumentgeneratorDocumentEnablepublicurlResult {
  publicUrl: string | null
}

/** Результат documentgenerator.document.get. */
export interface iBXRestDocumentgeneratorDocumentGetResult {
  document: iBXRestDocumentgeneratorDocument
}

export type iBXRestDocumentGeneratorDocumentOrder = Partial<Record<
  'id' | 'title' | 'number' | 'templateId' | 'provider' | 'value' | 'fileId' | 'imageId' | 'pdfId' | 'createTime' | 'updateTime' | 'values' | 'createdBy' | 'updatedBy',
  iBXRestParamSort
>>

/** Параметры documentgenerator.document.list. */
export interface iBXRestParamDocumentgeneratorDocumentList {
  select?: (keyof iBXRestDocumentGeneratorDocumentOrder | '*')[]
  order?: iBXRestDocumentGeneratorDocumentOrder
  filter?: {
    id?: number
    title?: string
    number?: string
    templateId?: number
    provider?: string
    value?: string
    fileId?: number
    imageId?: number
    pdfId?: number
    createTime?: string
    updateTime?: string
    values?: Record<string, unknown>
    createdBy?: number
    updatedBy?: number
    '%title'?: string
    '>=createTime'?: string
  }
  start?: number
}

/** Результат documentgenerator.document.list. */
export interface iBXRestDocumentgeneratorDocumentListResult {
  documents: {
    createdBy?: string
    createTime?: string | null
    downloadUrl?: string
    downloadUrlMachine?: string
    fileId?: number | string
    id?: string
    imageId?: number | string
    imageUrl?: string
    imageUrlMachine?: string
    number?: string
    pdfId?: number | string
    pdfUrl?: string
    pdfUrlMachine?: string
    provider?: string
    stampsEnabled?: boolean
    templateId?: string
    title?: string
    updatedBy?: number
    updateTime?: string | null
    value?: string
    values?: Record<string, unknown> | null
  }[]
}

/** Параметры documentgenerator.document.update. */
export interface iBXRestParamDocumentgeneratorDocumentUpdate {
  id: number
  values?: {
    DocumentNumber?: string
    CurrentDate?: string
    ClientName?: string
    ClientPhone?: string
    Total?: string
    Comment?: string
    UserName?: string
    [field: string]: unknown
  }
  stampsEnabled?: number
  fields?: {
    TYPE?: string
    FORMAT?: Record<string, unknown>
    PROVIDER?: string
    TITLE?: string
  }
}

/** Результат documentgenerator.document.update. */
export interface iBXRestDocumentgeneratorDocumentUpdateResult {
  document: {
    createdBy: string | null
    createTime: string | null
    downloadUrl: string
    downloadUrlMachine: string
    emailDiskFile: number
    id: string
    imageUrl?: string
    imageUrlMachine?: string
    isTransformationError: boolean
    number: string
    pdfUrl?: string
    pdfUrlMachine?: string
    printUrl?: string
    printUrlMachine?: string
    provider: string
    publicUrl: string
    publicUrlView: {
      time: string | null
    }
    pullTag: string
    stampsEnabled: boolean
    templateId: string
    title: string
    updatedBy: number | null
    updateTime: string | null
    value: string
    values: Record<string, unknown>
  }
}
