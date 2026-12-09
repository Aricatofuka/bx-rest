import { Navvy } from '../services/navvy'
import type {
  iBXRestMailserviceFieldsResult,
  iBXRestMailserviceGetResult,
  iBXRestMailserviceListResult,
  iBXRestParamMailserviceAdd,
  iBXRestParamMailserviceDelete,
  iBXRestParamMailserviceUpdate
} from '../typification/rest/mailservice'
import { $add, $delete, $fields, $get, $list, $mailservice, $update } from '../consts/part-name-methods'

export class BXRestNavvyMailService {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Создаёт почтовый сервис
   * @see https://apidocs.bitrix24.ru/api-reference/mailservice/mailservice-add.html
   */
  add(param: iBXRestParamMailserviceAdd) {
    return this.Navvy.simple<number, number, iBXRestParamMailserviceAdd>(
      [$mailservice, $add], param
    )
  }

  /**
   * Удаляет почтовый сервис
   * @see https://apidocs.bitrix24.ru/api-reference/mailservice/mailservice-delete.html
   */
  delete(param: iBXRestParamMailserviceDelete) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamMailserviceDelete>(
      [$mailservice, $delete], param
    )
  }

  /**
   * Возвращает названия полей почтового сервиса
   * @see https://apidocs.bitrix24.ru/api-reference/mailservice/mailservice-fields.html
   */
  fields() {
    return this.Navvy.simple<iBXRestMailserviceFieldsResult>([$mailservice, $fields])
  }

  /**
   * Возвращает параметры почтового сервиса по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/mailservice/mailservice-get.html
   */
  get(param: iBXRestParamMailserviceDelete) {
    return this.Navvy.simple<
      iBXRestMailserviceGetResult,
      iBXRestMailserviceGetResult,
      iBXRestParamMailserviceDelete
    >(
      [$mailservice, $get], param
    )
  }

  /**
   * Возвращает список активных почтовых сервисов текущего сайта
   * @see https://apidocs.bitrix24.ru/api-reference/mailservice/mailservice-list.html
   */
  list() {
    return this.Navvy.simple<iBXRestMailserviceListResult>([$mailservice, $list])
  }

  /**
   * Обновляет параметры почтового сервиса
   * @see https://apidocs.bitrix24.ru/api-reference/mailservice/mailservice-update.html
   */
  update(param: iBXRestParamMailserviceUpdate) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamMailserviceUpdate>(
      [$mailservice, $update], param
    )
  }
}
