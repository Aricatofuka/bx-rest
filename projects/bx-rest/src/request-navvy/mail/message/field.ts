import { Navvy } from '../../../services/navvy'
import type {
  iBXRestMailMessageFieldGetResult,
  iBXRestMailMessageFieldListResult,
  iBXRestParamMailMessageFieldList
} from '../../../typification/rest/mail/message/field'
import { iBXRestParamMailFieldGet } from '../../../typification/rest/mail'
import { $field, $get, $list, $mail, $message } from '../../../consts/part-name-methods'

export class BXRestNavvyMailMessageField  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает описание поля письма
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-field-get.html
   */
  get(param: iBXRestParamMailFieldGet) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageFieldGetResult,
      iBXRestMailMessageFieldGetResult,
      iBXRestParamMailFieldGet
    >([$mail, $message, $field, $get], param)
  }

  /**
   * Возвращает список полей письма
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-field-list.html
   */
  list(param: iBXRestParamMailMessageFieldList = {}) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageFieldListResult,
      iBXRestMailMessageFieldListResult,
      iBXRestParamMailMessageFieldList
    >([$mail, $message, $field, $list], param)
  }
}
