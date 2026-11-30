import { iBXRestParamUserGet, iBXRestParamUserGetFilter } from './get'

export interface iBXRestParamUserSearch extends Omit<iBXRestParamUserGet, 'FILTER'> {
  /** Фильтр поиска, включая обычные фильтры `user.get`. */
  FILTER?: iBXRestParamUserGetFilter & iBXRestParamUserSearchFilter
}

export interface iBXRestParamUserSearchFilter {
  /** Поиск по имени, фамилии, отчеству, должности и подразделению. */
  FIND?: string
  NAME?: string
  LAST_NAME?: string
  SECOND_NAME?: string
  WORK_POSITION?: string
  UF_DEPARTMENT_NAME?: string
  USER_TYPE?: 'employee' | 'extranet' | 'email'
}
