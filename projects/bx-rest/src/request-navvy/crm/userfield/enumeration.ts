import { Navvy } from '../../../services/navvy'
import { iBXRestCrmObject } from '../../../typification/rest/crm'
import { $crm, $enumeration, $fields, $userfield } from '../../../consts/part-name-methods'

export class BXRestNavvyCrmUserFieldEnumeration {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает описание полей для пользовательского поля типа enumeration
   */
  fields() {
    return this.Navvy.simple<iBXRestCrmObject>([$crm, $userfield, $enumeration, $fields])
  }
}

