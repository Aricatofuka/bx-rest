import { Navvy } from '../../../services/navvy'
import type {
  iBXRestMailMailboxFieldGetResult,
  iBXRestMailMailboxFieldListResult,
  iBXRestParamMailMailboxFieldList
} from '../../../typification/rest/mail/mailbox/field'
import {
  iBXRestMailFieldSelect,
  iBXRestMailMailboxSelect,
  iBXRestParamMailFieldGet
} from '../../../typification/rest/mail'
import { $field, $get, $list, $mail, $mailbox } from '../../../consts/part-name-methods'

export class BXRestNavvyMailMailboxField  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает описание поля почтового ящика
   * @see https://apidocs.bitrix24.ru/api-reference/mail/mailbox/mail-mailbox-field-get.html
   */
  get(param: iBXRestParamMailFieldGet<
    iBXRestMailMailboxSelect,
    iBXRestMailFieldSelect
  >) {
    return this.Navvy.simpleV3<
      iBXRestMailMailboxFieldGetResult,
      iBXRestMailMailboxFieldGetResult,
      iBXRestParamMailFieldGet<
        iBXRestMailMailboxSelect,
        iBXRestMailFieldSelect
      >
    >([$mail, $mailbox, $field, $get], param)
  }

  /**
   * Возвращает список полей почтового ящика
   * @see https://apidocs.bitrix24.ru/api-reference/mail/mailbox/mail-mailbox-field-list.html
   */
  list(param: iBXRestParamMailMailboxFieldList = {}) {
    return this.Navvy.simpleV3<
      iBXRestMailMailboxFieldListResult,
      iBXRestMailMailboxFieldListResult,
      iBXRestParamMailMailboxFieldList
    >([$mail, $mailbox, $field, $list], param)
  }
}
