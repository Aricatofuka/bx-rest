import { iBXRestYesNo } from '../../base/yes-no'

export interface iBXRestUserUserField {
  ID: string,
  ENTITY_ID: "USER",
  FIELD_NAME: string,
  USER_TYPE_ID: string,
  XML_ID: string | null,
  SORT: string,
  MULTIPLE: iBXRestYesNo,
  MANDATORY: iBXRestYesNo,
  SHOW_FILTER: string,
  SHOW_IN_LIST: iBXRestYesNo,
  EDIT_IN_LIST: iBXRestYesNo,
  IS_SEARCHABLE: iBXRestYesNo,
  SETTINGS: Record<string, unknown>
  LIST?: iCustomUserFieldInfoSETTINGSTypeEnumerationLIST[],
  EDIT_FORM_LABEL?: string | Record<string, string>,
  LIST_COLUMN_LABEL?: string | Record<string, string>,
  LIST_FILTER_LABEL?: string | Record<string, string>,
  ERROR_MESSAGE?: string | Record<string, string>,
  HELP_MESSAGE?: string | Record<string, string>,
  USER_TYPE_OWNER?: string,
}

export interface iCustomUserFieldInfoSETTINGSTypeString {
  SIZE: number,
  ROWS: number,
  REGEXP: string | null,
  MIN_LENGTH: number,
  MAX_LENGTH: number,
  DEFAULT_VALUE: string | null
}

export interface iCustomUserFieldInfoSETTINGSTypeFile {
  SIZE: number,
  LIST_WIDTH: number,
  LIST_HEIGHT: number,
  MAX_SHOW_SIZE: number,
  MAX_ALLOWED_SIZE: number,
  EXTENSIONS: any[], // TODO: Позже описать
  TARGET_BLANK: iBXRestYesNo
}

export interface iCustomUserFieldInfoSETTINGSTypeEnumeration {
  DISPLAY: 'UI' | 'DIALOG',
  LIST_HEIGHT: number,
  CAPTION_NO_VALUE: string,
  SHOW_NO_VALUE: iBXRestYesNo
}

export interface iCustomUserFieldInfoSETTINGSTypeEnumerationLIST{
  ID: string,
  SORT: string,
  VALUE: string,
  DEF: iBXRestYesNo,
  XML_ID?: string
}

export interface iCustomUserFieldInfoSETTINGSTypeDatetime {
  DEFAULT_VALUE: {
    TYPE: 'NONE',
    VALUE: string
  },
  "USE_SECOND": iBXRestYesNo,
  "USE_TIMEZONE": iBXRestYesNo
}


export type iCustomUserFieldInfoType = string


