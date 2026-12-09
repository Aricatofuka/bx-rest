import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamUserconsentAgreementText,
  iBXRestUserconsentAgreementListResult,
  iBXRestUserconsentAgreementTextResult
} from '../../typification/rest/userconsent/agreement'
import { $agreement, $list, $text, $userconsent } from '../../consts/part-name-methods'

export class BXRestNavvyUserConsentAgreement {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список соглашений
   * @see https://apidocs.bitrix24.ru/api-reference/user-consent/user-consent-agreement-list.html
   */
  list() {
    return this.Navvy.simple<iBXRestUserconsentAgreementListResult>([$userconsent, $agreement, $list])
  }

  /**
   * Возвращает текст соглашения
   * @see https://apidocs.bitrix24.ru/api-reference/user-consent/user-consent-agreement-text.html
   */
  text(param: iBXRestParamUserconsentAgreementText) {
    return this.Navvy.simple<
      iBXRestUserconsentAgreementTextResult,
      iBXRestUserconsentAgreementTextResult,
      iBXRestParamUserconsentAgreementText
    >(
      [$userconsent, $agreement, $text], param
    )
  }
}

