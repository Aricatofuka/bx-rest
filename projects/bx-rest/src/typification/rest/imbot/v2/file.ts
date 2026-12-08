/** Параметры imbot.v2.File.download. */
export interface iBXRestParamImbotV2FileDownload {
  botId: number
  botToken?: string
  fileId: number
}

/** Результат imbot.v2.File.download. */
export interface iBXRestImbotV2FileDownloadResult {
  downloadUrl: string
}

/** Параметры imbot.v2.File.upload. */
export interface iBXRestParamImbotV2FileUpload {
  botId: number
  botToken?: string
  dialogId: string
  fields: {
    name: string
    content: string
    message?: string
  }
}

/** Результат imbot.v2.File.upload. */
export interface iBXRestImbotV2FileUploadResult {
  file: {
    id: number
    chatId: number
    name: string
    extension: string
    size: number
  }
  messageId: number
  chatId: number
  dialogId: string
}
