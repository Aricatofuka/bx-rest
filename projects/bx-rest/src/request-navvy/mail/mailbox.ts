import { Navvy } from '../../services/navvy'
import type {
  iBXRestMailMailboxGetResult,
  iBXRestMailMailboxListResult,
  iBXRestMailMailboxSendersResult,
  iBXRestParamMailMailboxList,
  iBXRestParamMailMailboxSenders
} from '../../typification/rest/mail/mailbox'
import {
  iBXRestMailMailboxSelect,
  iBXRestParamMailGet
} from '../../typification/rest/mail'
import { $get, $list, $mail, $mailbox, $senders } from '../../consts/part-name-methods'
import { restV3PageNav } from '../../services/navvy/sequential-navs'
import { MAIL_MAILBOX_MAX_PAGE_SIZE, MAIL_PAGE_SIZE } from '../../consts/page-size'
import { BXRestNavvyMailMailboxField } from './mailbox/field'

export class BXRestNavvyMailMailbox  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Поля почтового ящика (`mail.mailbox.field.*`).
   */
  public readonly field = new BXRestNavvyMailMailboxField()

  /**
   * Возвращает почтовый ящик по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/mail/mailbox/mail-mailbox-get.html
   */
  get(param: iBXRestParamMailGet<iBXRestMailMailboxSelect>) {
    return this.Navvy.simpleV3<
      iBXRestMailMailboxGetResult,
      iBXRestMailMailboxGetResult,
      iBXRestParamMailGet<iBXRestMailMailboxSelect>
    >([$mail, $mailbox, $get], param)
  }

  /**
   * Возвращает список почтовых ящиков текущего пользователя
   * @see https://apidocs.bitrix24.ru/api-reference/mail/mailbox/mail-mailbox-list.html
   */
  list(param: iBXRestParamMailMailboxList = {}) {
    return this.Navvy.pagNavSequentialV3<
      iBXRestMailMailboxListResult,
      iBXRestMailMailboxListResult,
      iBXRestParamMailMailboxList
    >([$mail, $mailbox, $list], param, restV3PageNav(MAIL_PAGE_SIZE, MAIL_MAILBOX_MAX_PAGE_SIZE))
  }

  /**
   * Возвращает адреса отправителей, доступные текущему пользователю
   * @see https://apidocs.bitrix24.ru/api-reference/mail/mailbox/mail-mailbox-senders.html
   */
  senders(param: iBXRestParamMailMailboxSenders = {}) {
    return this.Navvy.simpleV3<
      iBXRestMailMailboxSendersResult,
      iBXRestMailMailboxSendersResult,
      iBXRestParamMailMailboxSenders
    >([$mail, $mailbox, $senders], param)
  }
}
