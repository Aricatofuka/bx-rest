import { Navvy } from '../../../services/navvy'
import type {
  iBXRestImV2FileDownloadResult,
  iBXRestImV2FileUploadResult,
  iBXRestParamImV2FileDownload,
  iBXRestParamImV2FileUpload
} from '../../../typification/rest/im/v2/file'
import { $File, $download, $im, $upload, $v2 } from '../../../consts/part-name-methods'

export class BXRestNavvyImV2File  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает ссылку для скачивания файла
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/im.v2/files/file-download.html
   */
  download(param: iBXRestParamImV2FileDownload) {
    return this.Navvy.simple<
      iBXRestImV2FileDownloadResult,
      iBXRestImV2FileDownloadResult,
      iBXRestParamImV2FileDownload
    >([$im, $v2, $File, $download], param)
  }

  /**
   * Загружает файл в чат
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/im.v2/files/file-upload.html
   */
  upload(param: iBXRestParamImV2FileUpload) {
    return this.Navvy.simple<
      iBXRestImV2FileUploadResult,
      iBXRestImV2FileUploadResult,
      iBXRestParamImV2FileUpload
    >([$im, $v2, $File, $upload], param)
  }
}

