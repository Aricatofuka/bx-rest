import type { iBXRestParamSort } from '../base/sort'

export interface iBXRestSalePaysystemRESTSERVICEID {
  TYPE?: string
  VALUE?: string
}

/** Параметры sale.paysystem.add. */
export interface iBXRestParamSalePaysystemAdd {
  NAME: string
  DESCRIPTION?: string
  PERSON_TYPE_ID: number
  BX_REST_HANDLER: string
  ACTIVE?: string
  SETTINGS?: {
    REST_SERVICE_ID?: iBXRestSalePaysystemRESTSERVICEID
    REST_SERVICE_KEY?: iBXRestSalePaysystemRESTSERVICEID
    PAYMENT_ID?: iBXRestSalePaysystemRESTSERVICEID
    [field: string]: unknown
  }
  ENTITY_REGISTRY_TYPE?: string
  LOGOTYPE?: string
  NEW_WINDOW?: string
  XML_ID?: string
}

/** Параметры sale.paysystem.delete. */
export interface iBXRestParamSalePaysystemDelete {
  ID: number
}

/** Параметры sale.paysystem.list. */
export interface iBXRestParamSalePaysystemList {
  SELECT?: string[]
  FILTER?: {
    '@ID'?: number[]
    [field: string]: unknown
  }
  ORDER?: Record<string, iBXRestParamSort>
}

/** Результат sale.paysystem.list. */
export type iBXRestSalePaysystemListResult = {
  ACTION_FILE?: string
  ACTIVE?: string
  ALLOW_EDIT_PAYMENT?: string
  AUTO_CHANGE_1C?: string
  CAN_PRINT_CHECK?: string
  DESCRIPTION?: string
  ENCODING?: string | null
  ENTITY_REGISTRY_TYPE?: string
  HAVE_ACTION?: string
  HAVE_PAYMENT?: string
  HAVE_PREPAY?: string
  HAVE_PRICE?: string
  HAVE_RESULT?: string
  HAVE_RESULT_RECEIVE?: string
  ID?: number
  IS_CASH?: string
  NAME?: string
  NEW_WINDOW?: string
  PERSON_TYPE_ID?: number
  PS_MODE?: string | null
  PSA_NAME?: string
  RESULT_FILE?: string | null
  SORT?: number
  TARIFF?: string | null
  XML_ID?: string
}[]

/** Параметры sale.paysystem.update. */
export interface iBXRestParamSalePaysystemUpdate {
  ID: number
  FIELDS?: {
    NAME?: string
    DESCRIPTION?: string
    PERSON_TYPE_ID?: number
    BX_REST_HANDLER?: string
    ACTIVE?: string
    NEW_WINDOW?: string
    LOGOTYPE?: string
    [field: string]: unknown
  }
}
