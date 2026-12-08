import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSaleBusinessvaluepersondomainBusinessValuePersonDomain {
  domain: string
  personTypeId: number
}

/** Параметры sale.businessValuePersonDomain.add. */
export interface iBXRestParamSaleBusinessValuePersonDomainAdd {
  fields: iBXRestSaleBusinessvaluepersondomainBusinessValuePersonDomain
}

/** Результат sale.businessValuePersonDomain.add. */
export interface iBXRestSaleBusinessValuePersonDomainAddResult {
  businessValuePersonDomain: iBXRestSaleBusinessvaluepersondomainBusinessValuePersonDomain
}

/** Результат sale.businessValuePersonDomain.getFields. */
export interface iBXRestSaleBusinessValuePersonDomainGetFieldsResult {
  businessValuePersonDomain: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.businessValuePersonDomain.list. */
export interface iBXRestParamSaleBusinessValuePersonDomainList {
  select?: string[]
  filter?: {
    '=domain'?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.businessValuePersonDomain.list. */
export interface iBXRestSaleBusinessValuePersonDomainListResult {
  businessValuePersonDomains: {
    personTypeId?: number
  }[]
}
