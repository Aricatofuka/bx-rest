import { iBXRestYesNo } from '../base/yes-no'
import { iBXRestParamSort } from '../base/sort'
import { iBXRestBaseParam } from '../support'
import { iAllBXGender } from './user'


export interface iBXRestParamUserGet extends iBXRestBaseParam {
  FILTER?: iBXRestParamUserGetFilter
  /** Поле сортировки; без него используется ID. */
  sort?: string
  /** Направление сортировки. */
  order?: iBXRestParamSort
  /** Возвращаемые поля; поддерживаются маски `*` и `UF_*`. */
  select?: string[]
  /** Размер копии фотографии в `PERSONAL_PHOTO`. */
  IMAGE_RESIZE?: 'small' | 'medium' | 'large'
  ADMIN_MODE?: boolean
}


export interface iBXRestParamUserGetFilter {
  ID?: number[] | number
  PERSONAL_BIRTHDAY?: string | string[]
  /** Принадлежность к структуре компании */
  UF_DEPARTMENT?: number[]
  /** Внутренний телефонный номер */
  UF_PHONE_INNER?: string
  /** Позволяет показать только авторизованных или нет пользователей */
  IS_ONLINE?: iBXRestYesNo
  /** Быстрый поиск по персональным данны */
  NAME_SEARCH?: string
  /**
   * Тип пользователя. Может принимать следующие значения:
   * employee - сотрудник
   * extranet - пользователь экстранета
   * email - почтовый пользователь
   */
  USER_TYPE?: 'employee' | 'extranet' | 'email' | 'bot'
  /**
   * При значении true исключает из запроса уволенных пользователей.
   * False показывает только уволенных
   * Отсутствие указателя показывает и тех и других
   */
  ACTIVE?: boolean
  EMAIL?: string
  NAME?: string
  LAST_NAME?: string
  SECOND_NAME?: string
  PERSONAL_GENDER?: iAllBXGender
  PERSONAL_PROFESSION?: string
  PERSONAL_WWW?: string
  PERSONAL_PHOTO?: string
  PERSONAL_ICQ?: string
  PERSONAL_PHONE?: string
  PERSONAL_FAX?: string
  PERSONAL_MOBILE?: string
  PERSONAL_PAGER?: string
  PERSONAL_STREET?: string
  PERSONAL_CITY?: string
  PERSONAL_STATE?: string
  PERSONAL_ZIP?: string
  PERSONAL_COUNTRY?: string
  PERSONAL_MAILBOX?: string
  PERSONAL_NOTES?: string
  WORK_COMPANY?: string
  WORK_POSITION?: string
  WORK_PHONE?: string
  WORK_DEPARTMENT?: string
  WORK_WWW?: string
  WORK_FAX?: string
  WORK_PAGER?: string
  WORK_STREET?: string
  WORK_MAILBOX?: string
  WORK_CITY?: string
  WORK_STATE?: string
  WORK_ZIP?: string
  WORK_COUNTRY?: string
  WORK_PROFILE?: string
  WORK_NOTES?: string
  UF_INTERESTS?: string
  UF_SKILLS?: string
  UF_WEB_SITES?: string
  UF_XING?: string
  UF_LINKEDIN?: string
  UF_FACEBOOK?: string
  UF_TWITTER?: string
  UF_SKYPE?: string
  UF_DISTRICT?: string
  /** Custom profile fields, including fields created in the portal. */
  [field: string]: unknown
}
