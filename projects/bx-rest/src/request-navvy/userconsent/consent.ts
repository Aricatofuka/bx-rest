import { Navvy } from '../../services/navvy'
import type { iBXRestParamUserconsentConsentAdd } from '../../typification/rest/userconsent/consent'
import { $add, $consent, $userconsent } from '../../consts/part-name-methods'

export class BXRestNavvyUserConsentConsent {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Сохраняет полученное согласие пользователя
   * @see https://apidocs.bitrix24.ru/api-reference/user-consent/user-consent-consent-add.html
   */
  add(param: iBXRestParamUserconsentConsentAdd) {
    return this.Navvy.simple<number, number, iBXRestParamUserconsentConsentAdd>(
      [$userconsent, $consent, $add], param
    )
  }
}

