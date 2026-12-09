import { Navvy } from '../../../services/navvy'
import type {
  iBXRestMailRecipientFieldGetResult,
  iBXRestMailRecipientFieldListResult,
  iBXRestParamMailRecipientFieldList
} from '../../../typification/rest/mail/recipient/field'
import {
  iBXRestMailFieldSelect,
  iBXRestMailRecipientSelect,
  iBXRestParamMailFieldGet
} from '../../../typification/rest/mail'
import { $field, $get, $list, $mail, $recipient } from '../../../consts/part-name-methods'

export class BXRestNavvyMailRecipientField  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает описание поля получателя
   * @see https://apidocs.bitrix24.ru/api-reference/mail/recipient/mail-recipient-field-get.html
   */
  get(param: iBXRestParamMailFieldGet<
    iBXRestMailRecipientSelect,
    iBXRestMailFieldSelect
  >) {
    return this.Navvy.simpleV3<
      iBXRestMailRecipientFieldGetResult,
      iBXRestMailRecipientFieldGetResult,
      iBXRestParamMailFieldGet<
        iBXRestMailRecipientSelect,
        iBXRestMailFieldSelect
      >
    >([$mail, $recipient, $field, $get], param)
  }

  /**
   * Возвращает список полей получателя
   * @see https://apidocs.bitrix24.ru/api-reference/mail/recipient/mail-recipient-field-list.html
   */
  list(param: iBXRestParamMailRecipientFieldList = {}) {
    return this.Navvy.simpleV3<
      iBXRestMailRecipientFieldListResult,
      iBXRestMailRecipientFieldListResult,
      iBXRestParamMailRecipientFieldList
    >([$mail, $recipient, $field, $list], param)
  }
}
