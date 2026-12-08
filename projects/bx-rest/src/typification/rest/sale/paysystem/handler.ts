export interface iBXRestSalePaysystemHandlerDEFAULT {
  PROVIDER_KEY?: string
  PROVIDER_VALUE?: string
}

export interface iBXRestSalePaysystemHandlerRESTSERVICEID {
  NAME?: string
  DESCRIPTION?: string
  SORT?: string
}

export interface iBXRestSalePaysystemHandlerPSCHANGESTATUSPAY {
  NAME?: string
  SORT?: string
  INPUT?: {
    TYPE?: string
  }
}

export interface iBXRestSalePaysystemHandlerPAYMENTID {
  NAME?: string
  SORT?: string
  GROUP?: string
  DEFAULT?: iBXRestSalePaysystemHandlerDEFAULT
}

/** Параметры sale.paysystem.handler.add. */
export interface iBXRestParamSalePaysystemHandlerAdd {
  NAME: string
  SORT?: number
  CODE: string
  SETTINGS: {
    CURRENCY?: string[]
    CLIENT_TYPE?: string
    FORM_DATA?: {
      ACTION_URI?: string
      METHOD?: string
      FIELDS?: {
        phone?: {
          VISIBLE?: string
          CODE?: {
            NAME?: string
            TYPE?: string
          }
        }
        selection?: {
          VISIBLE?: string
          CODE?: {
            NAME?: string
            INPUT?: {
              TYPE?: string
            }
          }
        }
        paymentId?: {
          CODE?: string
          VISIBLE?: string
        }
        serviceid?: {
          CODE?: string
        }
      }
    }
    CODES?: {
      REST_SERVICE_ID?: iBXRestSalePaysystemHandlerRESTSERVICEID
      REST_SERVICE_KEY?: iBXRestSalePaysystemHandlerRESTSERVICEID
      PAYMENT_ID?: iBXRestSalePaysystemHandlerPAYMENTID
      PAYMENT_SHOULD_PAY?: iBXRestSalePaysystemHandlerPAYMENTID
      PS_CHANGE_STATUS_PAY?: iBXRestSalePaysystemHandlerPSCHANGESTATUSPAY
      PAYMENT_BUYER_ID?: iBXRestSalePaysystemHandlerPAYMENTID
      PS_WORK_MODE?: {
        NAME?: string
        SORT?: string
        INPUT?: {
          TYPE?: string
          OPTIONS?: {
            TEST?: string
            REGULAR?: string
          }
        }
      }
    }
    [field: string]: unknown
  }
}

/** Параметры sale.paysystem.handler.delete. */
export interface iBXRestParamSalePaysystemHandlerDelete {
  ID: number
}

/** Результат sale.paysystem.handler.list. */
export type iBXRestSalePaysystemHandlerListResult = {
  CODE: string
  ID: string
  NAME: string
  SETTINGS: Record<string, unknown>
  SORT: string
}[]

/** Параметры sale.paysystem.handler.update. */
export interface iBXRestParamSalePaysystemHandlerUpdate {
  ID: number
  FIELDS: {
    CODE?: string
    NAME?: string
    SORT?: number
    SETTINGS?: {
      CURRENCY?: string[]
      FORM_DATA?: {
        ACTION_URI?: string
        METHOD?: string
        PARAMS?: {
          serviceid?: string
          invoiceNumber?: string
          Sum?: string
          customer?: string
        }
      }
      CODES?: {
        REST_SERVICE_ID_2?: iBXRestSalePaysystemHandlerRESTSERVICEID
        REST_SERVICE_KEY_2?: iBXRestSalePaysystemHandlerRESTSERVICEID
        PAYMENT_ID_2?: iBXRestSalePaysystemHandlerPAYMENTID
        PAYMENT_SHOULD_PAY_2?: iBXRestSalePaysystemHandlerPAYMENTID
        PS_CHANGE_STATUS_PAY_2?: iBXRestSalePaysystemHandlerPSCHANGESTATUSPAY
        PAYMENT_BUYER_ID_2?: iBXRestSalePaysystemHandlerPAYMENTID
      }
    }
    [field: string]: unknown
  }
}
