import { Navvy } from '../../services/navvy'
import type {
  iBXRestLandingRoleGetListResult,
  iBXRestLandingRoleGetRightsResult,
  iBXRestParamLandingRoleEnable,
  iBXRestParamLandingRoleGetList,
  iBXRestParamLandingRoleGetRights,
  iBXRestParamLandingRoleSetAccessCodes,
  iBXRestParamLandingRoleSetRights
} from '../../typification/rest/landing/role'
import { $enable, $getList, $getRights, $isEnabled, $landing, $role, $setAccessCodes, $setRights } from '../../consts/part-name-methods'

export class BXRestNavvyLandingRole  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Включает модель прав доступа для приложения
   * @see https://apidocs.bitrix24.ru/api-reference/landing/rights/landing-role-enable.html
   */
  public enable(param: iBXRestParamLandingRoleEnable) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingRoleEnable
    >([$landing, $role, $enable], param)
  }
  /**
   * Возвращает список ролей модели прав доступа
   * @see https://apidocs.bitrix24.ru/api-reference/landing/rights/role-model/landing-role-get-list.html
   */
  public getList(param: iBXRestParamLandingRoleGetList = {}) {
    return this.Navvy.simple<
      iBXRestLandingRoleGetListResult,
      iBXRestLandingRoleGetListResult,
      iBXRestParamLandingRoleGetList
    >([$landing, $role, $getList], param)
  }
  /**
   * Возвращает права роли модели прав доступа
   * @see https://apidocs.bitrix24.ru/api-reference/landing/rights/role-model/landing-role-get-rights.html
   */
  public getRights(param: iBXRestParamLandingRoleGetRights) {
    return this.Navvy.simple<
      iBXRestLandingRoleGetRightsResult,
      iBXRestLandingRoleGetRightsResult,
      iBXRestParamLandingRoleGetRights
    >([$landing, $role, $getRights], param)
  }
  /**
   * Проверяет, включена ли модель прав доступа для приложения
   * @see https://apidocs.bitrix24.ru/api-reference/landing/rights/landing-role-is-enabled.html
   */
  public isEnabled() {
    return this.Navvy.simple<boolean>([$landing, $role, $isEnabled])
  }
  /**
   * Назначает роли коды доступа пользователей и групп
   * @see https://apidocs.bitrix24.ru/api-reference/landing/rights/role-model/landing-role-set-access-codes.html
   */
  public setAccessCodes(param: iBXRestParamLandingRoleSetAccessCodes) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingRoleSetAccessCodes
    >([$landing, $role, $setAccessCodes], param)
  }
  /**
   * Устанавливает права роли модели прав доступа
   * @see https://apidocs.bitrix24.ru/api-reference/landing/rights/role-model/landing-role-set-rights.html
   */
  public setRights(param: iBXRestParamLandingRoleSetRights) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingRoleSetRights
    >([$landing, $role, $setRights], param)
  }
}

