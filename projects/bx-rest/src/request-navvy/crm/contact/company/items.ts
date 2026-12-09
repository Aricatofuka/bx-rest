import { Navvy } from '../../../../services/navvy'
import { iBXRestCrmObject, iBXRestCrmParams } from '../../../../typification/rest/crm'
import { $company, $contact, $crm, $delete, $get, $items, $set } from '../../../../consts/part-name-methods'

export class BXRestNavvyCrmContactCompanyItems {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Очищает набор компаний контакта
   */
  delete(param: iBXRestCrmParams) {
    return this.Navvy.simple<boolean, boolean, iBXRestCrmParams>(
      [$crm, $contact, $company, $items, $delete],
      param
    )
  }

  /**
   * Возвращает набор компаний, связанных с контактом
   */
  get(param: iBXRestCrmParams) {
    return this.Navvy.simple<iBXRestCrmObject[], iBXRestCrmObject[], iBXRestCrmParams>(
      [$crm, $contact, $company, $items, $get],
      param
    )
  }

  /**
   * Устанавливает набор компаний для контакта
   */
  set(param: iBXRestCrmParams) {
    return this.Navvy.simple<boolean, boolean, iBXRestCrmParams>(
      [$crm, $contact, $company, $items, $set],
      param
    )
  }
}
