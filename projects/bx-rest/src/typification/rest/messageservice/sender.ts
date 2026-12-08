/** Параметры messageservice.sender.add. */
export interface iBXRestParamMessageserviceSenderAdd {
  CODE: string
  TYPE: string
  HANDLER: string
  NAME: string | Record<string, unknown>
  DESCRIPTION?: string | Record<string, unknown>
}

/** Параметры messageservice.sender.delete. */
export interface iBXRestParamMessageserviceSenderDelete {
  CODE: string
}

/** Результат messageservice.sender.list. */
export type iBXRestMessageserviceSenderListResult = string[]

/** Параметры messageservice.sender.update. */
export interface iBXRestParamMessageserviceSenderUpdate {
  CODE: string
  HANDLER?: string
  NAME?: string | Record<string, unknown>
  DESCRIPTION?: string | Record<string, unknown>
}
