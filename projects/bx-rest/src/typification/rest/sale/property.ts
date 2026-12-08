import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSaleProperty {
  active: string
  code: string
  defaultValue: string
  description: string
  id: number
  inputFieldLocation: string
  isAddress: string
  isAddressFrom: string
  isAddressTo: string
  isEmail: string
  isFiltered: string
  isLocation: string
  isLocation4tax: string
  isPayer: string
  isPhone: string
  isProfileName: string
  isZip: string
  multiple: string
  name: string
  personTypeId: number
  propsGroupId: number
  required: string
  settings: Record<string, unknown>
  sort: number
  type: string
  userProps: string
  util: string
  xmlId: string
}

/** Параметры sale.property.add. */
export interface iBXRestParamSalePropertyAdd {
  fields: {
    personTypeId: number
    propsGroupId: number
    name: string
    type: string
    code?: string
    active?: string
    util?: string
    userProps?: string
    isFiltered?: string
    sort?: number
    description?: string
    required?: string
    multiple?: string
    xmlId?: string
    defaultValue?: string
    settings?: {
      minlength?: number
      maxlength?: number
      pattern?: string
      multiline?: string
      cols?: number
      rows?: number
      size?: number
    }
    isAddress?: string
    isEmail?: string
    isPayer?: string
    isPhone?: string
    isProfileName?: string
    isZip?: string
  }
}

/** Результат sale.property.add. */
export interface iBXRestSalePropertyAddResult {
  property: iBXRestSaleProperty
}

/** Результат sale.property.get. */
export interface iBXRestSalePropertyGetResult {
  property: {
    active: string
    code: string
    defaultValue: string
    description: string
    id: number
    inputFieldLocation: string
    isAddress: string
    isAddressFrom: string
    isAddressTo: string
    isEmail: string
    isFiltered: string
    isLocation: string
    isLocation4tax: string
    isPayer: string
    isPhone: string
    isProfileName: string
    isZip: string
    multiple: string
    name: string
    personTypeId: number
    propsGroupId: number
    required: string
    settings: Record<string, unknown> | unknown[]
    sort: number
    type: string
    userProps: string
    util: string
    xmlId: string
  }
}

/** Параметры sale.property.getFieldsByType. */
export interface iBXRestParamSalePropertyGetFieldsByType {
  type: string
}

/** Результат sale.property.getFieldsByType. */
export interface iBXRestSaleFieldDescriptor {
  isImmutable: boolean
  isReadOnly: boolean
  isRequired: boolean
  type: string
  fields?: Record<string, iBXRestSaleFieldDescriptor> | []
}

/** Результат sale.property.getFieldsByType. */
export interface iBXRestSalePropertyGetFieldsByTypeResult {
  property: Record<string, iBXRestSaleFieldDescriptor>
}

/** Параметры sale.property.list. */
export interface iBXRestParamSalePropertyList {
  select?: string[]
  filter?: {
    '@type'?: string[]
    '%code'?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.property.list. */
export interface iBXRestSalePropertyListResult {
  properties: {
    active?: string
    code?: string
    defaultValue?: string
    description?: string
    id?: number
    inputFieldLocation?: string
    isAddress?: string
    isAddressFrom?: string
    isAddressTo?: string
    isEmail?: string
    isFiltered?: string
    isLocation?: string
    isLocation4tax?: string
    isPayer?: string
    isPhone?: string
    isProfileName?: string
    isZip?: string
    multiple?: string
    name?: string
    personTypeId?: number
    propsGroupId?: number
    required?: string
    settings?: unknown[] | {
      size: number
    }
    sort?: number
    type?: string
    userProps?: string
    util?: string
    xmlId?: string
  }[]
}

/** Параметры sale.property.update. */
export interface iBXRestParamSalePropertyUpdate {
  id: number
  fields: {
    name: string
    code?: string
    active?: string
    util?: string
    userProps?: string
    isFiltered?: string
    sort?: number
    description?: string
    required?: string
    multiple?: string
    xmlId?: string
    defaultValue?: string
    settings?: {
      multiline?: string
      maxlength?: number
      [field: string]: unknown
    }
    isAddress?: string
    isEmail?: string
    isPayer?: string
    isPhone?: string
    isProfileName?: string
    isZip?: string
  }
}
