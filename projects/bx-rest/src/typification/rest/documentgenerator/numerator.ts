export interface iBXRestDocumentgeneratorNumeratorBitrixMainNumeratorGeneratorSequentNumberGenerator {
  start?: number
  step?: number
  length?: number
  padString?: string
  periodicBy?: string
  timezone?: string
  isDirectNumeration?: boolean
}

export interface iBXRestDocumentgeneratorNumeratorBitrixMainNumeratorGeneratorSequentNumberGenerator2 {
  isDirectNumeration: boolean
  length: number
  padString: string
  periodicBy: string | null
  start: number
  step: number
  timezone: string | null
}

/** Параметры documentgenerator.numerator.add. */
export interface iBXRestParamDocumentgeneratorNumeratorAdd {
  fields: {
    name: string
    template: string
    settings?: {
      Bitrix_Main_Numerator_Generator_SequentNumberGenerator?: iBXRestDocumentgeneratorNumeratorBitrixMainNumeratorGeneratorSequentNumberGenerator
    }
  }
}

/** Результат documentgenerator.numerator.add. */
export interface iBXRestDocumentgeneratorNumeratorAddResult {
  numerator: {
    code: string | null
    id: number
    name: string
    settings: {
      Bitrix_Main_Numerator_Generator_SequentNumberGenerator: iBXRestDocumentgeneratorNumeratorBitrixMainNumeratorGeneratorSequentNumberGenerator2
    }
    template: string
  }
}

/** Параметры documentgenerator.numerator.delete. */
export interface iBXRestParamDocumentgeneratorNumeratorDelete {
  id: number
}

/** Результат documentgenerator.numerator.get. */
export interface iBXRestDocumentgeneratorNumeratorGetResult {
  numerator: {
    code: string | null
    id: string
    name: string
    settings: Record<string, iBXRestDocumentgeneratorNumeratorBitrixMainNumeratorGeneratorSequentNumberGenerator2>
    template: string
  }
}

/** Результат documentgenerator.numerator.list. */
export interface iBXRestDocumentgeneratorNumeratorListResult {
  numerators: {
    id: string
    name: string
    settings: {
      Bitrix_Main_Numerator_Generator_SequentNumberGenerator?: iBXRestDocumentgeneratorNumeratorBitrixMainNumeratorGeneratorSequentNumberGenerator2
    }
    template: string
  }[]
}

/** Параметры documentgenerator.numerator.update. */
export interface iBXRestParamDocumentgeneratorNumeratorUpdate {
  id: number
  fields: {
    name?: string
    template?: string
    settings?: {
      Bitrix_Main_Numerator_Generator_SequentNumberGenerator?: iBXRestDocumentgeneratorNumeratorBitrixMainNumeratorGeneratorSequentNumberGenerator
    }
  }
}

/** Результат documentgenerator.numerator.update. */
export interface iBXRestDocumentgeneratorNumeratorUpdateResult {
  code: string | null
  id: string
  name: string
  settings: {
    Bitrix_Main_Numerator_Generator_SequentNumberGenerator: iBXRestDocumentgeneratorNumeratorBitrixMainNumeratorGeneratorSequentNumberGenerator2
  }
  template: string
}
