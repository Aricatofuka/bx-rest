import type { iBXRestCrmFieldsDescription } from '../../typification/rest/crm/enum'
import { Navvy } from '../../services/navvy'
import { lowerCaseOrder } from '../../functions/lowerCaseOrder'
import { $add, $crm, $delete, $fields, $get, $lead, $list, $update } from '../../consts/part-name-methods'
import {
  iBXRestParamCrmLeadAdd,
  iBXRestParamCrmLeadGet,
  iBXRestParamCrmLeadList,
  iBXRestParamCrmLeadUpdate,
  iBXRestParamCrmLeadDelete
} from '../../typification/rest/crm'
import { BXRestMapCrmLead } from '../../map/crm'
import { BXRestNavvyCrmLeadContact } from './lead/contact'
import { BXRestNavvyCrmLeadDetails } from './lead/details'
import { BXRestNavvyCrmLeadProductRows } from './lead/productrows'
import { BXRestNavvyCrmLeadUserField } from './lead/userfield'

export class BXRestNavvyCrmLead {
  /**
   * Контакты лида (`crm.lead.contact.*`).
   */
  public readonly contact = new BXRestNavvyCrmLeadContact()
  /**
   * Карточка лида (`crm.lead.details.*`).
   */
  public readonly details = new BXRestNavvyCrmLeadDetails()
  /**
   * Товары лида (`crm.lead.productrows.*`).
   */
  public readonly productRows = new BXRestNavvyCrmLeadProductRows()
  /**
   * Пользовательские поля лида (`crm.lead.userfield.*`).
   */
  public readonly userField = new BXRestNavvyCrmLeadUserField()
  url = {
    /**
     * Создает новый лид
     */
    add: [$crm, $lead, $add],
    /**
     * Возвращает лид по идентификатору
     */
    get: [$crm, $lead, $get],
    /**
     * Возвращает список лидов
     */
    list: [$crm, $lead, $list],
    /**
     * Обновляет существующий лид
     */
    update: [$crm, $lead, $update],
    /**
     * Удаляет лид
     */
    delete: [$crm, $lead, $delete],
    /**
     * Возвращает описание полей лида
     */
    fields: [$crm, $lead, $fields]
  }

  private Navvy = Navvy.forCurrentContext()

  /**
   * Создает новый лид
   * @param param
   */
  add(param: iBXRestParamCrmLeadAdd) {
    return this.Navvy.simple<number, number, iBXRestParamCrmLeadAdd>(this.url.add, param)
  }

  /**
   * Возвращает лид по идентификатору
   * @param param
   */
  get(param: iBXRestParamCrmLeadGet) {
    return this.Navvy.simple(
      this.url.get,
      param,
      BXRestMapCrmLead.get
    )
  }

  /**
   * Возвращает список лидов
   * @param param
   */
  list(param: iBXRestParamCrmLeadList) {
    return this.Navvy.pagNav(
      this.url.list,
      // crm.lead.list ждёт order в нижнем регистре ('asc'/'desc'), в отличие
      // от остального REST API — публичный тип унифицирован на iBXRestParamSort
      // ('ASC'/'DESC'), а тут приводим обратно к тому, что реально нужно
      // отправить на бэкенд. См. lowerCaseOrder.
      { ...param, order: lowerCaseOrder(param.order) },
      BXRestMapCrmLead.list
    )
  }

  /**
   * Обновляет существующий лид
   * @param param
   */
  update(param: iBXRestParamCrmLeadUpdate) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamCrmLeadUpdate>(this.url.update, param)
  }

  /**
   * Удаляет лид
   * @param param
   */
  delete(param: iBXRestParamCrmLeadDelete) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamCrmLeadDelete>(this.url.delete, param)
  }

  /**
   * Возвращает описание полей лида
   * @see https://apidocs.bitrix24.ru/api-reference/crm/leads/crm-lead-fields.html
   */
  fields() {
    return this.Navvy.simple<iBXRestCrmFieldsDescription>(this.url.fields)
  }
}

