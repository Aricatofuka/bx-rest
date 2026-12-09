import { Navvy } from '../../services/navvy'
import type {
  iBXRestMailMessageCreatecalendareventResult,
  iBXRestMailMessageCreatechatResult,
  iBXRestMailMessageCreatecrmactivityResult,
  iBXRestMailMessageCreatefeedpostResult,
  iBXRestMailMessageCreatetaskResult,
  iBXRestMailMessageForwardResult,
  iBXRestMailMessageGetResult,
  iBXRestMailMessageListResult,
  iBXRestMailMessageMovetofolderResult,
  iBXRestMailMessageRemovecrmactivityResult,
  iBXRestMailMessageThreadResult,
  iBXRestParamMailMessageCreatecalendarevent,
  iBXRestParamMailMessageCreatechat,
  iBXRestParamMailMessageCreatefeedpost,
  iBXRestParamMailMessageCreatetask,
  iBXRestParamMailMessageForward,
  iBXRestParamMailMessageList,
  iBXRestParamMailMessageMovetofolder,
  iBXRestParamMailMessageReply,
  iBXRestParamMailMessageSend,
  iBXRestParamMailMessageThread
} from '../../typification/rest/mail/message'
import {
  iBXRestMailMessageSelect,
  iBXRestParamMailGet
} from '../../typification/rest/mail'
import { $createcalendarevent, $createchat, $createcrmactivity, $createfeedpost, $createtask, $forward, $get, $list, $mail, $message, $movetofolder, $removecrmactivity, $reply, $send, $thread } from '../../consts/part-name-methods'
import { BXRestNavvyMailMessageField } from './message/field'
import { restV3PageNav } from '../../services/navvy/sequential-navs'
import { MAIL_MESSAGE_MAX_PAGE_SIZE, MAIL_PAGE_SIZE } from '../../consts/page-size'

export class BXRestNavvyMailMessage  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Поля письма (`mail.message.field.*`).
   */
  public readonly field = new BXRestNavvyMailMessageField()

  /**
   * Создаёт событие календаря из письма
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-createcalendarevent.html
   */
  createcalendarevent(param: iBXRestParamMailMessageCreatecalendarevent) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageCreatecalendareventResult,
      iBXRestMailMessageCreatecalendareventResult,
      iBXRestParamMailMessageCreatecalendarevent
    >([$mail, $message, $createcalendarevent], param)
  }

  /**
   * Создаёт чат из письма
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-createchat.html
   */
  createchat(param: iBXRestParamMailMessageCreatechat) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageCreatechatResult,
      iBXRestMailMessageCreatechatResult,
      iBXRestParamMailMessageCreatechat
    >([$mail, $message, $createchat], param)
  }

  /**
   * Создаёт дело CRM из письма
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-createcrmactivity.html
   */
  createcrmactivity(param: iBXRestParamMailMessageCreatechat) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageCreatecrmactivityResult,
      iBXRestMailMessageCreatecrmactivityResult,
      iBXRestParamMailMessageCreatechat
    >([$mail, $message, $createcrmactivity], param)
  }

  /**
   * Создаёт сообщение Ленты новостей из письма
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-createfeedpost.html
   */
  createfeedpost(param: iBXRestParamMailMessageCreatefeedpost) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageCreatefeedpostResult,
      iBXRestMailMessageCreatefeedpostResult,
      iBXRestParamMailMessageCreatefeedpost
    >([$mail, $message, $createfeedpost], param)
  }

  /**
   * Создаёт задачу из письма
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-createtask.html
   */
  createtask(param: iBXRestParamMailMessageCreatetask) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageCreatetaskResult,
      iBXRestMailMessageCreatetaskResult,
      iBXRestParamMailMessageCreatetask
    >([$mail, $message, $createtask], param)
  }

  /**
   * Пересылает письмо
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-forward.html
   */
  forward(param: iBXRestParamMailMessageForward) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageForwardResult,
      iBXRestMailMessageForwardResult,
      iBXRestParamMailMessageForward
    >([$mail, $message, $forward], param)
  }

  /**
   * Возвращает письмо по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-get.html
   */
  get(param: iBXRestParamMailGet<iBXRestMailMessageSelect>) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageGetResult,
      iBXRestMailMessageGetResult,
      iBXRestParamMailGet<iBXRestMailMessageSelect>
    >([$mail, $message, $get], param)
  }

  /**
   * Ищет письма в почтовых ящиках текущего пользователя
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-list.html
   */
  list(param: iBXRestParamMailMessageList = {}) {
    return this.Navvy.pagNavSequentialV3<
      iBXRestMailMessageListResult,
      iBXRestMailMessageListResult,
      iBXRestParamMailMessageList
    >([$mail, $message, $list], param, restV3PageNav(MAIL_PAGE_SIZE, MAIL_MESSAGE_MAX_PAGE_SIZE))
  }

  /**
   * Перемещает письма в папку, спам или корзину
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-movetofolder.html
   */
  movetofolder(param: iBXRestParamMailMessageMovetofolder) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageMovetofolderResult,
      iBXRestMailMessageMovetofolderResult,
      iBXRestParamMailMessageMovetofolder
    >([$mail, $message, $movetofolder], param)
  }

  /**
   * Удаляет связь письма с делом CRM
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-removecrmactivity.html
   */
  removecrmactivity(param: iBXRestParamMailMessageCreatechat) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageRemovecrmactivityResult,
      iBXRestMailMessageRemovecrmactivityResult,
      iBXRestParamMailMessageCreatechat
    >([$mail, $message, $removecrmactivity], param)
  }

  /**
   * Отправляет ответ на письмо
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-reply.html
   */
  reply(param: iBXRestParamMailMessageReply) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageForwardResult,
      iBXRestMailMessageForwardResult,
      iBXRestParamMailMessageReply
    >([$mail, $message, $reply], param)
  }

  /**
   * Отправляет новое письмо
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-send.html
   */
  send(param: iBXRestParamMailMessageSend) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageForwardResult,
      iBXRestMailMessageForwardResult,
      iBXRestParamMailMessageSend
    >([$mail, $message, $send], param)
  }

  /**
   * Возвращает цепочку писем по идентификатору одного письма
   * @see https://apidocs.bitrix24.ru/api-reference/mail/message/mail-message-thread.html
   */
  thread(param: iBXRestParamMailMessageThread) {
    return this.Navvy.simpleV3<
      iBXRestMailMessageThreadResult,
      iBXRestMailMessageThreadResult,
      iBXRestParamMailMessageThread
    >([$mail, $message, $thread], param)
  }
}
