import { Navvy } from '../../../services/navvy'
import type {
  iBXRestImbotV2FileDownloadResult,
  iBXRestImbotV2FileUploadResult,
  iBXRestParamImbotV2FileDownload,
  iBXRestParamImbotV2FileUpload
} from '../../../typification/rest/imbot/v2/file'
import { $File, $download, $imbot, $upload, $v2 } from '../../../consts/part-name-methods'

export class BXRestNavvyImBotV2File  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает ссылку для скачивания файла
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/files/file-download.html
   */
  download(param: iBXRestParamImbotV2FileDownload) {
    return this.Navvy.simple<
      iBXRestImbotV2FileDownloadResult,
      iBXRestImbotV2FileDownloadResult,
      iBXRestParamImbotV2FileDownload
    >([$imbot, $v2, $File, $download], param)
  }

  /**
   * Загружает файл в чат
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/files/file-upload.html
   */
  upload(param: iBXRestParamImbotV2FileUpload) {
    return this.Navvy.simple<
      iBXRestImbotV2FileUploadResult,
      iBXRestImbotV2FileUploadResult,
      iBXRestParamImbotV2FileUpload
    >([$imbot, $v2, $File, $upload], param)
  }
}

