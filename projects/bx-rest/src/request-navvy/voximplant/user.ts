import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamVoximplantUserActivatephone,
  iBXRestParamVoximplantUserGet,
  iBXRestVoximplantUserGetResult
} from '../../typification/rest/voximplant/user'
import { $activatephone, $deactivatephone, $get, $user, $voximplant } from '../../consts/part-name-methods'

export class BXRestNavvyVoxImplantUser  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Устанавливает сотруднику признак наличия SIP-аппарата
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/users/voximplant-user-activate-phone.html
   */
  activatephone(param: iBXRestParamVoximplantUserActivatephone) {
    return this.Navvy.simple<number, number, iBXRestParamVoximplantUserActivatephone>([$voximplant, $user, $activatephone], param)
  }

  /**
   * Снимает с сотрудника признак наличия SIP-аппарата
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/users/voximplant-user-deactivate-phone.html
   */
  deactivatephone(param: iBXRestParamVoximplantUserActivatephone) {
    return this.Navvy.simple<number, number, iBXRestParamVoximplantUserActivatephone>([$voximplant, $user, $deactivatephone], param)
  }

  /**
   * Возвращает настройки пользователей телефонии
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/users/voximplant-user-get.html
   */
  get(param: iBXRestParamVoximplantUserGet) {
    return this.Navvy.simple<
      iBXRestVoximplantUserGetResult,
      iBXRestVoximplantUserGetResult,
      iBXRestParamVoximplantUserGet
    >([$voximplant, $user, $get], param)
  }
}

