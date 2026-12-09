import { Navvy } from '../../services/navvy'
import type {
  iBXRestMailRecipientListcontactsResult,
  iBXRestParamMailRecipientListcontacts,
  iBXRestParamMailRecipientListemployees
} from '../../typification/rest/mail/recipient'
import { $listcontacts, $listemployees, $mail, $recipient } from '../../consts/part-name-methods'
import { BXRestNavvyMailRecipientField } from './recipient/field'

export class BXRestNavvyMailRecipient  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Поля получателя (`mail.recipient.field.*`).
   */
  public readonly field = new BXRestNavvyMailRecipientField()

  /**
   * Ищет контакты из адресной книги
   * @see https://apidocs.bitrix24.ru/api-reference/mail/recipient/mail-recipient-listcontacts.html
   */
  listcontacts(param: iBXRestParamMailRecipientListcontacts = {}) {
    return this.Navvy.simpleV3<
      iBXRestMailRecipientListcontactsResult,
      iBXRestMailRecipientListcontactsResult,
      iBXRestParamMailRecipientListcontacts
    >([$mail, $recipient, $listcontacts], param)
  }

  /**
   * Ищет сотрудников по имени или e-mail
   * @see https://apidocs.bitrix24.ru/api-reference/mail/recipient/mail-recipient-listemployees.html
   */
  listemployees(param: iBXRestParamMailRecipientListemployees) {
    return this.Navvy.simpleV3<
      iBXRestMailRecipientListcontactsResult,
      iBXRestMailRecipientListcontactsResult,
      iBXRestParamMailRecipientListemployees
    >([$mail, $recipient, $listemployees], param)
  }
}

