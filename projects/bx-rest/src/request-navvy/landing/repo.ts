import { Navvy } from '../../services/navvy'
import type {
  iBXRestLandingRepoCheckContentResult,
  iBXRestLandingRepoGetListResult,
  iBXRestLandingRepoUnbindResult,
  iBXRestParamLandingRepoCheckContent,
  iBXRestParamLandingRepoGetList,
  iBXRestParamLandingRepoRegister,
  iBXRestParamLandingRepoUnbind,
  iBXRestParamLandingRepoUnregister
} from '../../typification/rest/landing/repo'
import { $checkContent, $getList, $landing, $register, $repo, $unbind, $unregister } from '../../consts/part-name-methods'

export class BXRestNavvyLandingRepo  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Проверяет содержимое пользовательского блока перед регистрацией
   * @see https://apidocs.bitrix24.ru/api-reference/landing/user-blocks/landing-repo-check-content.html
   */
  public checkContent(param: iBXRestParamLandingRepoCheckContent) {
    return this.Navvy.simple<
      iBXRestLandingRepoCheckContentResult,
      iBXRestLandingRepoCheckContentResult,
      iBXRestParamLandingRepoCheckContent
    >([$landing, $repo, $checkContent], param)
  }
  /**
   * Возвращает список пользовательских блоков репозитория
   * @see https://apidocs.bitrix24.ru/api-reference/landing/user-blocks/landing-repo-get-list.html
   */
  public getList(param: iBXRestParamLandingRepoGetList = {}) {
    return this.Navvy.simple<
      iBXRestLandingRepoGetListResult,
      iBXRestLandingRepoGetListResult,
      iBXRestParamLandingRepoGetList
    >([$landing, $repo, $getList], param)
  }
  /**
   * Регистрирует пользовательский блок в репозитории
   * @see https://apidocs.bitrix24.ru/api-reference/landing/user-blocks/landing-repo-register.html
   */
  public register(param: iBXRestParamLandingRepoRegister) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingRepoRegister
    >([$landing, $repo, $register], param)
  }
  /**
   * Удаляет место встраивания, зарегистрированное текущим приложением
   * @see https://apidocs.bitrix24.ru/api-reference/landing/embedding/landing-repo-unbind.html
   */
  public unbind(param: iBXRestParamLandingRepoUnbind) {
    return this.Navvy.simple<
      iBXRestLandingRepoUnbindResult,
      iBXRestLandingRepoUnbindResult,
      iBXRestParamLandingRepoUnbind
    >([$landing, $repo, $unbind], param)
  }
  /**
   * Удаляет пользовательский блок из репозитория
   * @see https://apidocs.bitrix24.ru/api-reference/landing/user-blocks/landing-repo-unregister.html
   */
  public unregister(param: iBXRestParamLandingRepoUnregister) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingRepoUnregister
    >([$landing, $repo, $unregister], param)
  }
}

