/** Параметры imopenlines.network.message.add. */
export interface iBXRestParamImopenlinesNetworkMessageAdd {
  CODE: string
  USER_ID: number
  MESSAGE: string
  ATTACH?: {
    ID?: number
    COLOR_TOKEN?: string
    BLOCKS?: {
      MESSAGE?: string
      FILE?: {
        NAME?: string
        LINK?: string
        SIZE?: number
      }[]
      IMAGE?: {
        NAME?: string
        LINK?: string
        PREVIEW?: string
        WIDTH?: number
        HEIGHT?: number
      }[]
    }[]
    [field: string]: unknown
  }
  KEYBOARD?: {
    BUTTONS?: {
      TEXT?: string
      LINK?: string
      DISPLAY?: string
      BG_COLOR_TOKEN?: string
    }[]
    [field: string]: unknown
  }
  URL_PREVIEW?: string
}
