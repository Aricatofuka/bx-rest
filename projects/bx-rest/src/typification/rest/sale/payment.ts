import type { iBXRestFieldMetadata } from '../base/field-metadata'
import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSalePayment {
  accountNumber: string
  comments: string
  companyId: number | null
  currency: string
  dateBill: string | null
  dateMarked: string | null
  datePaid: string | null
  datePayBefore: string | null
  dateResponsibleId: string | null
  empMarkedId: number | null
  empPaidId: number | null
  empResponsibleId: number | null
  empReturnId: number | null
  externalPayment: string
  id: number
  id1c: string
  isReturn: string
  marked: string
  orderId: number
  paid: string
  payReturnComment: string
  payReturnDate: string | null
  payReturnNum: string
  paySystemId: number
  paySystemIsCash: string
  paySystemName: string
  paySystemXmlId: string
  payVoucherDate: string | null
  payVoucherNum: string
  priceCod: number
  psCurrency: string
  psInvoiceId: string
  psResponseDate: string | null
  psStatus: string
  psStatusCode: string
  psStatusDescription: string
  psStatusMessage: string
  psSum: number | null
  reasonMarked: string
  responsibleId: number | null
  sum: number
  updated1c: string
  version1c: string
  xmlId: string
}

/** Параметры sale.payment.add. */
export interface iBXRestParamSalePaymentAdd {
  fields: {
    orderId: number
    paySystemId: number
    paid?: string
    datePaid?: string
    empPaidId?: number
    psStatus?: string
    psStatusCode?: string
    psStatusDescription?: string
    psStatusMessage?: string
    psSum?: number
    psCurrency?: string
    psResponseDate?: string
    payVoucherNum?: string
    payVoucherDate?: string
    datePayBefore?: string
    dateBill?: string
    xmlId?: string
    sum?: number
    companyId?: number
    payReturnNum?: string
    priceCod?: number
    payReturnDate?: string
    empReturnId?: number
    payReturnComment?: string
    responsibleId?: number
    empResponsibleId?: number
    isReturn?: string
    comments?: string
    updated1c?: string
    id1c?: string
    version1c?: string
    externalPayment?: string
    psInvoiceId?: string
    marked?: string
    reasonMarked?: string
    empMarkedId?: number
  }
}

/** Результат sale.payment.add. */
export interface iBXRestSalePaymentAddResult {
  payment: iBXRestSalePayment
}

/** Результат sale.payment.get. */
export interface iBXRestSalePaymentGetResult {
  payment: {
    accountNumber: string
    comments: string
    companyId: number | null
    currency: string
    dateBill: string | null
    dateMarked: string | null
    datePaid: string | null
    datePayBefore: string | null
    dateResponsibleId: string | null
    empMarkedId: number | null
    empPaidId: number | null
    empResponsibleId: number
    empReturnId: number | null
    externalPayment: string
    id: number
    id1c: string
    isReturn: string
    marked: string
    orderId: number
    paid: string
    payReturnComment: string
    payReturnDate: string | null
    payReturnNum: string
    paySystemId: number
    paySystemIsCash: string
    paySystemName: string
    paySystemXmlId: string
    payVoucherDate: string | null
    payVoucherNum: string
    priceCod: number | null
    psCurrency: string
    psInvoiceId: string
    psResponseDate: string | null
    psStatus: string
    psStatusCode: string
    psStatusDescription: string
    psStatusMessage: string
    psSum: number | null
    reasonMarked: string
    responsibleId: number
    sum: number
    updated1c: string
    version1c: string
    xmlId: string
  }
}

/** Результат sale.payment.getFields. */
export interface iBXRestSalePaymentGetFieldsResult {
  payment: Record<string, iBXRestFieldMetadata>
}

/** Параметры sale.payment.list. */
export interface iBXRestParamSalePaymentList {
  select?: string[]
  filter?: {
    '<id'?: number
    paid?: string
    [field: string]: unknown
  }
  order?: Record<string, iBXRestParamSort>
  start?: number
}

/** Результат sale.payment.list. */
export interface iBXRestSalePaymentListResult {
  payments: {
    accountNumber?: string
    comments?: string
    companyId?: number | null
    currency?: string
    dateBill?: string | null
    dateMarked?: string | null
    datePaid?: string | null
    datePayBefore?: string | null
    dateResponsibleId?: string | null
    empMarkedId?: number | null
    empPaidId?: number | null
    empResponsibleId?: number | null
    empReturnId?: number | null
    externalPayment?: string
    id?: number
    id1c?: string
    isReturn?: string
    marked?: string
    orderId?: number
    paid?: string
    payReturnComment?: string
    payReturnDate?: string | null
    payReturnNum?: string
    paySystemId?: number
    paySystemIsCash?: string
    paySystemName?: string
    paySystemXmlId?: string
    payVoucherDate?: string | null
    payVoucherNum?: string
    priceCod?: number | null
    psCurrency?: string
    psInvoiceId?: string
    psResponseDate?: string | null
    psStatus?: string
    psStatusCode?: string
    psStatusDescription?: string
    psStatusMessage?: string
    psSum?: number | null
    reasonMarked?: string
    responsibleId?: number | null
    sum?: number
    updated1c?: string
    version1c?: string
    xmlId?: string
  }[]
}

/** Параметры sale.payment.update. */
export interface iBXRestParamSalePaymentUpdate {
  id: number
  fields: {
    paySystemId: number
    paid?: string
    datePaid?: string
    empPaidId?: number
    psStatus?: string
    psStatusCode?: string
    psStatusDescription?: string
    psStatusMessage?: string
    psSum?: number
    psCurrency?: string
    psResponseDate?: string
    payVoucherNum?: string
    payVoucherDate?: string
    datePayBefore?: string
    dateBill?: string
    xmlId?: string
    sum?: number
    companyId?: number
    payReturnNum?: string
    priceCod?: number
    payReturnDate?: string
    empReturnId?: number
    payReturnComment?: string
    responsibleId?: number
    empResponsibleId?: number
    isReturn?: string
    comments?: string
    updated1c?: string
    id1c?: string
    version1c?: string
    externalPayment?: string
    psInvoiceId?: string
    marked?: string
    reasonMarked?: string
    empMarkedId?: number
  }
}
