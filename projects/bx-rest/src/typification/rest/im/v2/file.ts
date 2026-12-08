/** Параметры im.v2.File.download. */
export interface iBXRestParamImV2FileDownload {
  dialogId: string
  fileId: number
}

/** Результат im.v2.File.download. */
export interface iBXRestImV2FileDownloadResult {
  downloadUrl: string
}

/** Параметры im.v2.File.upload. */
export interface iBXRestParamImV2FileUpload {
  dialogId: string
  fields: {
    name: string
    content: string
    message?: string
  }
}

/** Результат im.v2.File.upload. */
export interface iBXRestImV2FileUploadResult {
  chatId: number
  dialogId: string
  file: {
    id: number
    name: string
    authorId?: number
    authorName?: string
    chatId?: number
    date?: string
    extension?: string
    image?: boolean
    isTranscribable?: boolean
    isVideoNote?: boolean
    isVoiceNote?: boolean
    mediaUrl?: {
      preview: Record<string, string>
    }
    progress?: number
    size?: number
    status?: string
    type?: string
    urlDownload?: string
    urlPreview?: string
    urlShow?: string
    viewerAttrs?: {
      viewer: string
      viewerType: string
      src: string
      objectId: string
      viewerGroupBy: string
      imChatId: number
      title: string
      unifiedLink: string
      actions: string
    }
  }
  messageId: number
}
