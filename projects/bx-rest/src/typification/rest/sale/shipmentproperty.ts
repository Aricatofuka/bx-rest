import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSaleShipmentpropertySettings {
  multiline?: string
  maxlength?: number
}

export interface iBXRestSaleShipmentpropertyProperty {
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
  settings: Record<string, string>
  sort: number
  type: string
  userProps: string
  util: string
  xmlId: string
}

/** Параметры sale.shipmentProperty.add. */
export interface iBXRestParamSaleShipmentPropertyAdd {
  fields: {
    personTypeId?: number
    propsGroupId?: number
    name?: string
    type?: string
    code?: string
    active?: string
    util?: string
    userProps?: string
    isFiltered?: string
    sort?: number
    description?: string
    required?: string
    multiple?: string
    settings?: iBXRestSaleShipmentpropertySettings
    xmlId?: string
    defaultValue?: string
    isProfileName?: string
    isPayer?: string
    isEmail?: string
    isPhone?: string
    isZip?: string
    isAddress?: string
    [field: string]: unknown
  }
}

/** Результат sale.shipmentProperty.add. */
export interface iBXRestSaleShipmentPropertyAddResult {
  property: iBXRestSaleShipmentpropertyProperty
}

/** Результат sale.shipmentProperty.get. */
export interface iBXRestSaleShipmentPropertyGetResult {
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
    settings: unknown[]
    sort: number
    type: string
    userProps: string
    util: string
    xmlId: string
  }
}

/** Параметры sale.shipmentProperty.getFieldsByType. */
export interface iBXRestParamSaleShipmentPropertyGetFieldsByType {
  type: string
}

/** Результат sale.shipmentProperty.getFieldsByType. */
export interface iBXRestSaleShipmentPropertyGetFieldsByTypeResult {
  property: Record<string, iBXRestFieldMetadata & { fields?: Record<string, iBXRestFieldMetadata> }>
}

/** Параметры sale.shipmentProperty.list. */
export interface iBXRestParamSaleShipmentPropertyList {
  select?: string[]
  filter?: {
    '=type'?: string
    '%code'?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.shipmentProperty.list. */
export interface iBXRestSaleShipmentPropertyListResult {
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
    settings?: Record<string, unknown> | unknown[] | {
      size: number
    }
    sort?: number
    type?: string
    userProps?: string
    util?: string
    xmlId?: string
  }[]
}

/** Параметры sale.shipmentProperty.update. */
export interface iBXRestParamSaleShipmentPropertyUpdate {
  id: number
  fields: {
    name?: string
    code?: string
    active?: string
    util?: string
    userProps?: string
    isFiltered?: string
    sort?: number
    description?: string
    required?: string
    multiple?: string
    settings?: iBXRestSaleShipmentpropertySettings
    xmlId?: string
    defaultValue?: string
    isProfileName?: string
    isPayer?: string
    isEmail?: string
    isPhone?: string
    isZip?: string
    isAddress?: string
    [field: string]: unknown
  }
}
