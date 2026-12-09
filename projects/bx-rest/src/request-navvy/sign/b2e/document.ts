import { Navvy } from '../../../services/navvy'
import type {
  iBXRestParamSignB2eDocumentSend,
  iBXRestSignB2eDocumentGetResult
} from '../../../typification/rest/sign/b2e/document'
import { iBXRestParamSignB2EDocumentGet } from '../../../typification/rest/sign'
import { $b2e, $document, $get, $send, $sign } from '../../../consts/part-name-methods'

export class BXRestNavvySignB2EDocument  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает информацию о документе и участниках подписания
   * @see https://apidocs.bitrix24.ru/api-reference/sign/sign-b2e-document-get.html
   */
  public get(param: iBXRestParamSignB2EDocumentGet) {
    return this.Navvy.simple<
      iBXRestSignB2eDocumentGetResult,
      iBXRestSignB2eDocumentGetResult,
      iBXRestParamSignB2EDocumentGet
    >([$sign, $b2e, $document, $get], param)
  }
  /**
   * Отправляет документ на подписание
   * @see https://apidocs.bitrix24.ru/api-reference/sign/sign-b2e-document-send.html
   */
  public send(param: iBXRestParamSignB2eDocumentSend) {
    return this.Navvy.simple<
      iBXRestSignB2eDocumentGetResult,
      iBXRestSignB2eDocumentGetResult,
      iBXRestParamSignB2eDocumentSend
    >([$sign, $b2e, $document, $send], param)
  }
}
