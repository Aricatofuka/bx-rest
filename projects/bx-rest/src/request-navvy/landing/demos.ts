import { Navvy } from '../../services/navvy'
import type {
  iBXRestLandingDemosGetListResult,
  iBXRestLandingDemosGetPageListResult,
  iBXRestLandingDemosRegisterResult,
  iBXRestParamLandingDemosGetList,
  iBXRestParamLandingDemosGetPageList,
  iBXRestParamLandingDemosRegister,
  iBXRestParamLandingDemosUnregister
} from '../../typification/rest/landing/demos'
import { $demos, $getList, $getPageList, $getSiteList, $landing, $register, $unregister } from '../../consts/part-name-methods'

export class BXRestNavvyLandingDemos  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список зарегистрированных шаблонов
   * @see https://apidocs.bitrix24.ru/api-reference/landing/demos/landing-demos-get-list.html
   */
  public getList(param: iBXRestParamLandingDemosGetList = {}) {
    return this.Navvy.simple<
      iBXRestLandingDemosGetListResult,
      iBXRestLandingDemosGetListResult,
      iBXRestParamLandingDemosGetList
    >([$landing, $demos, $getList], param)
  }
  /**
   * Возвращает список шаблонов для создания страниц
   * @see https://apidocs.bitrix24.ru/api-reference/landing/demos/landing-demos-get-page-list.html
   */
  public getPageList(param: iBXRestParamLandingDemosGetPageList) {
    return this.Navvy.simple<
      iBXRestLandingDemosGetPageListResult,
      iBXRestLandingDemosGetPageListResult,
      iBXRestParamLandingDemosGetPageList
    >([$landing, $demos, $getPageList], param)
  }
  /**
   * Возвращает список шаблонов для создания сайтов
   * @see https://apidocs.bitrix24.ru/api-reference/landing/demos/landing-demos-get-site-list.html
   */
  public getSiteList(param: iBXRestParamLandingDemosGetPageList) {
    return this.Navvy.simple<
      iBXRestLandingDemosGetPageListResult,
      iBXRestLandingDemosGetPageListResult,
      iBXRestParamLandingDemosGetPageList
    >([$landing, $demos, $getSiteList], param)
  }
  /**
   * Регистрирует шаблон в мастере создания сайта и страницы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/demos/landing-demos-register.html
   */
  public register(param: iBXRestParamLandingDemosRegister) {
    return this.Navvy.simple<
      iBXRestLandingDemosRegisterResult,
      iBXRestLandingDemosRegisterResult,
      iBXRestParamLandingDemosRegister
    >([$landing, $demos, $register], param)
  }
  /**
   * Удаляет зарегистрированный пользовательский шаблон
   * @see https://apidocs.bitrix24.ru/api-reference/landing/demos/landing-demos-unregister.html
   */
  public unregister(param: iBXRestParamLandingDemosUnregister) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingDemosUnregister
    >([$landing, $demos, $unregister], param)
  }
}

