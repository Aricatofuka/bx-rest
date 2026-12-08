import type { iBXRestParamSort } from '../base/sort'

import type { iBXRestYesNo } from '../base/yes-no'

export interface iBXRestDocumentgeneratorTemplate {
  active: string
  code: string
  createTime: string | null
  download: string
  downloadMachine: string
  id: string
  isDeleted: string
  moduleId: string
  name: string
  numeratorId: string
  providers: Record<string, string>
  region: string
  sort: string
  timezone: string | null
  updateTime: string | null
  users: Record<string, string>
  withStamps: string
}

/** Параметры documentgenerator.template.add. */
export interface iBXRestParamDocumentgeneratorTemplateAdd {
  fields: {
    name: string
    file: string[]
    numeratorId: number
    region: string
    code?: string
    users?: string[]
    active?: string
    withStamps?: string
    sort?: number
    timezone?: string
  }
}

/** Результат documentgenerator.template.add. */
export interface iBXRestDocumentgeneratorTemplateAddResult {
  template: {
    active: iBXRestYesNo
    code: string
    createTime: string
    download: string
    downloadMachine: string
    id: string
    isDeleted: iBXRestYesNo
    moduleId: string
    name: string
    numeratorId: string
    providers: Record<string, string>
    region: string
    sort: string
    timezone: string | null
    updateTime: string
    users: Record<string, string>
    withStamps: iBXRestYesNo
  }
}

/** Параметры documentgenerator.template.delete. */
export interface iBXRestParamDocumentgeneratorTemplateDelete {
  id: number
}

/** Результат documentgenerator.template.get. */
export interface iBXRestDocumentgeneratorTemplateGetResult {
  template: iBXRestDocumentgeneratorTemplate
}

export type iBXRestDocumentGeneratorTemplateOrder = Partial<Record<
  'id' | 'active' | 'name' | 'code' | 'region' | 'timezone' | 'sort' | 'createTime' | 'updateTime' | 'createdBy' | 'updatedBy' | 'moduleId' | 'fileId' | 'bodyType' | 'numeratorId' | 'withStamps' | 'productsTableVariant' | 'isDeleted' | 'isDefault' | 'users' | 'providers',
  iBXRestParamSort
>>

/** Параметры documentgenerator.template.list. */
export interface iBXRestParamDocumentgeneratorTemplateList {
  select?: (keyof iBXRestDocumentGeneratorTemplateOrder | '*')[]
  order?: iBXRestDocumentGeneratorTemplateOrder
  filter?: {
    id?: number
    active?: string
    name?: string
    code?: string
    region?: string
    timezone?: string
    sort?: number
    createTime?: string
    updateTime?: string
    createdBy?: unknown
    updatedBy?: unknown
    moduleId?: string
    fileId?: number
    bodyType?: string
    numeratorId?: number
    withStamps?: string
    productsTableVariant?: string
    isDeleted?: string
    isDefault?: string
    users?: unknown[]
    providers?: unknown[]
    '>=createTime'?: string
  }
  start?: number
}

/** Результат documentgenerator.template.list. */
export interface iBXRestDocumentgeneratorTemplateListResult {
  templates: Record<string, {
    id: string
    active: string
    name: string
    code: string
    region: string
    timezone: string | null
    sort: string
    createTime: string | null
    updateTime: string | null
    createdBy: string
    updatedBy: string | null
    moduleId: string
    fileId: string
    bodyType: string
    numeratorId: string
    withStamps: string
    productsTableVariant: string
    isDeleted: string
    isDefault: string
    download: string
    downloadMachine: string
    users?: string[]
    providers?: string[]
  }> | [] | Record<string, {
    id: string
    active: string
    name: string
    code: string
    region: string
    timezone: string
    sort: string
    createTime: string
    updateTime: string
    createdBy: string
    updatedBy: null
    moduleId: string
    fileId: string
    bodyType: string
    numeratorId: string
    withStamps: string
    productsTableVariant: string
    isDeleted: string
    isDefault: string
    download: string
    providers: string[]
    users: string[]
    downloadMachine: string
  }>
}

/** Параметры documentgenerator.template.update. */
export interface iBXRestParamDocumentgeneratorTemplateUpdate {
  id: number
  fields: {
    name?: string
    file?: unknown
    numeratorId?: number
    region?: string
    code?: string
    users?: string[]
    providers?: unknown[]
    active?: string
    withStamps?: string
    sort?: number
    timezone?: string
  }
}
