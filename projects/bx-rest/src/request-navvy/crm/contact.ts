import type { iBXRestCrmFieldsDescription } from '../../typification/rest/crm/enum'
import { Navvy } from '../../services/navvy'
import { lowerCaseOrder } from '../../functions/lowerCaseOrder'
import { $add, $contact, $crm, $delete, $fields, $get, $list, $update } from '../../consts/part-name-methods'
import {
  iBXRestParamCrmContactAdd,
  iBXRestParamCrmContactGet,
  iBXRestParamCrmContactList,
  iBXRestParamCrmContactUpdate,
  iBXRestParamCrmContactDelete
} from '../../typification/rest/crm'
import { BXRestMapCrmContact } from '../../map/crm'
import { BXRestNavvyCrmContactCompany } from './contact/company'
import { BXRestNavvyCrmContactDetails } from './contact/details'
import { BXRestNavvyCrmContactUserField } from './contact/userfield'

export class BXRestNavvyCrmContact {
  /**
   * Компании контакта (`crm.contact.company.*`).
   */
  public readonly company = new BXRestNavvyCrmContactCompany()
  /**
   * Карточка контакта (`crm.contact.details.*`).
   */
  public readonly details = new BXRestNavvyCrmContactDetails()
  /**
   * Пользовательские поля контактов (`crm.contact.userfield.*`).
   */
  public readonly userField = new BXRestNavvyCrmContactUserField()
  url = {
    /**
     * Создает новый контакт
     */
    add: [$crm, $contact, $add],
    /**
     * Возвращает контакт по идентификатору
     */
    get: [$crm, $contact, $get],
    /**
     * Возвращает список контактов
     */
    list: [$crm, $contact, $list],
    /**
     * Обновляет существующий контакт
     */
    update: [$crm, $contact, $update],
    /**
     * Удаляет контакт
     */
    delete: [$crm, $contact, $delete],
    /**
     * Возвращает описание полей контакта
     */
    fields: [$crm, $contact, $fields]
  }

  private Navvy = Navvy.forCurrentContext()

  /**
   * Создает новый контакт
   * @param param
   */
  add(param: iBXRestParamCrmContactAdd) {
    return this.Navvy.simple<number, number, iBXRestParamCrmContactAdd>(this.url.add, param)
  }

  /**
   * Возвращает контакт по идентификатору
   * @param param
   */
  get(param: iBXRestParamCrmContactGet) {
    return this.Navvy.simple(
      this.url.get,
      param,
      BXRestMapCrmContact.get
    )
  }

  /**
   * Возвращает список контактов
   * @param param
   */
  list(param: iBXRestParamCrmContactList) {
    return this.Navvy.pagNav(
      this.url.list,
      // crm.contact.list ждёт order в нижнем регистре ('asc'/'desc'), в отличие
      // от остального REST API — публичный тип унифицирован на iBXRestParamSort
      // ('ASC'/'DESC'), а тут приводим обратно к тому, что реально нужно
      // отправить на бэкенд. См. lowerCaseOrder.
      { ...param, order: lowerCaseOrder(param.order) },
      BXRestMapCrmContact.list
    )
  }

  /**
   * Обновляет существующий контакт
   * @param param
   */
  update(param: iBXRestParamCrmContactUpdate) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamCrmContactUpdate>(this.url.update, param)
  }

  /**
   * Удаляет контакт
   * @param param
   */
  delete(param: iBXRestParamCrmContactDelete) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamCrmContactDelete>(this.url.delete, param)
  }

  /**
   * Возвращает описание полей контакта
   * @see https://apidocs.bitrix24.ru/api-reference/crm/contacts/crm-contact-fields.html
   */
  fields() {
    return this.Navvy.simple<iBXRestCrmFieldsDescription>(this.url.fields)
  }
}

