import type { iBXRestCrmFieldsDescription } from '../../typification/rest/crm/enum'
import { Navvy } from '../../services/navvy'
import { lowerCaseOrder } from '../../functions/lowerCaseOrder'
import { $add, $crm, $deal, $delete, $fields, $get, $list, $update } from '../../consts/part-name-methods'
import {
  iBXRestParamCrmDealAdd,
  iBXRestParamCrmDealGet,
  iBXRestParamCrmDealList,
  iBXRestParamCrmDealUpdate,
  iBXRestParamCrmDealDelete
} from '../../typification/rest/crm'
import { BXRestMapCrmDeal } from '../../map/crm'
import { BXRestNavvyCrmDealContact } from './deal/contact'
import { BXRestNavvyCrmDealDetails } from './deal/details'
import { BXRestNavvyCrmDealProductRows } from './deal/productrows'
import { BXRestNavvyCrmDealRecurring } from './deal/recurring'
import { BXRestNavvyCrmDealUserField } from './deal/userfield'

export class BXRestNavvyCrmDeal {
  /**
   * Контакты сделки (`crm.deal.contact.*`).
   */
  public readonly contact = new BXRestNavvyCrmDealContact()
  /**
   * Карточка сделки (`crm.deal.details.*`).
   */
  public readonly details = new BXRestNavvyCrmDealDetails()
  /**
   * Товарные позиции сделки (`crm.deal.productrows.*`).
   */
  public readonly productRows = new BXRestNavvyCrmDealProductRows()
  /**
   * Шаблоны регулярных сделок (`crm.deal.recurring.*`).
   */
  public readonly recurring = new BXRestNavvyCrmDealRecurring()
  /**
   * Пользовательские поля сделок (`crm.deal.userfield.*`).
   */
  public readonly userField = new BXRestNavvyCrmDealUserField()
  url = {
    /**
     * Создает новую сделку
     */
    add: [$crm, $deal, $add],
    /**
     * Возвращает сделку по идентификатору
     */
    get: [$crm, $deal, $get],
    /**
     * Возвращает список сделок
     */
    list: [$crm, $deal, $list],
    /**
     * Обновляет существующую сделку
     */
    update: [$crm, $deal, $update],
    /**
     * Удаляет сделку
     */
    delete: [$crm, $deal, $delete],
    /**
     * Возвращает описание полей сделки
     */
    fields: [$crm, $deal, $fields]
  }

  private Navvy = Navvy.forCurrentContext()

  /**
   * Создает новую сделку
   * @param param
   */
  add(param: iBXRestParamCrmDealAdd) {
    return this.Navvy.simple<number, number, iBXRestParamCrmDealAdd>(this.url.add, param)
  }

  /**
   * Возвращает сделку по идентификатору
   * @param param
   */
  get(param: iBXRestParamCrmDealGet) {
    return this.Navvy.simple(
      this.url.get,
      param,
      BXRestMapCrmDeal.get
    )
  }

  /**
   * Возвращает список сделок
   * @param param
   */
  list(param: iBXRestParamCrmDealList) {
    return this.Navvy.pagNav(
      this.url.list,
      // crm.deal.list ждёт order в нижнем регистре ('asc'/'desc'), в отличие
      // от остального REST API — публичный тип унифицирован на iBXRestParamSort
      // ('ASC'/'DESC'), а тут приводим обратно к тому, что реально нужно
      // отправить на бэкенд. См. lowerCaseOrder.
      { ...param, order: lowerCaseOrder(param.order) },
      BXRestMapCrmDeal.list
    )
  }

  /**
   * Обновляет существующую сделку
   * @param param
   */
  update(param: iBXRestParamCrmDealUpdate) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamCrmDealUpdate>(this.url.update, param)
  }

  /**
   * Удаляет сделку
   * @param param
   */
  delete(param: iBXRestParamCrmDealDelete) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamCrmDealDelete>(this.url.delete, param)
  }

  /**
   * Возвращает описание полей сделки
   * @see https://apidocs.bitrix24.ru/api-reference/crm/deals/crm-deal-fields.html
   */
  fields() {
    return this.Navvy.simple<iBXRestCrmFieldsDescription>(this.url.fields)
  }
}

