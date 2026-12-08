export type iBXRestFilterGenerator<Type> = { [Property in keyof Type as `${iBXRestFilterGeneratorKey<Property & string>}`]?: Type[Property] }
export type iBXRestFilterGeneratorKey<T extends string> = `${iBXRestFilterKeys}${T}`
export type iBXRestFilterKeys = '' | '<' | '>'  | '!'  | '<='  | '>=' | '%'

/** Операторы сравнения в фильтрах REST 3.0. */
export type iBXRestV3FilterOperator = '=' | '!=' | '>' | '>=' | '<' | '<=' | 'in' | 'between'

export type iBXRestV3FilterValue = string | number | boolean | null

/** Условия верхнего уровня объединяются по AND. Вложенные группы могут использовать OR. */
export type iBXRestV3Filter = (
  | [field: string, value: iBXRestV3FilterValue | iBXRestV3FilterValue[]]
  | [field: string, operator: iBXRestV3FilterOperator, value: iBXRestV3FilterValue | iBXRestV3FilterValue[]]
  | { logic: 'and' | 'or'; conditions: iBXRestV3Filter }
)[]
