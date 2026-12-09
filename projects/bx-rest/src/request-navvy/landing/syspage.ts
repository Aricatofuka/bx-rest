import { Navvy } from '../../services/navvy'
import type {
  iBXRestLandingSyspageGetResult,
  iBXRestLandingSyspageGetSpecialPageResult,
  iBXRestParamLandingSyspageDeleteForLanding,
  iBXRestParamLandingSyspageDeleteForSite,
  iBXRestParamLandingSyspageGetSpecialPage,
  iBXRestParamLandingSyspageSet
} from '../../typification/rest/landing/syspage'
import { iBXRestParamLandingSysPageGet } from '../../typification/rest/landing'
import { $deleteForLanding, $deleteForSite, $get, $getSpecialPage, $landing, $set, $syspage } from '../../consts/part-name-methods'

export class BXRestNavvyLandingSysPage  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Снимает признак специальной страницы со страницы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/special-pages/landing-syspage-delete-for-landing.html
   */
  public deleteForLanding(param: iBXRestParamLandingSyspageDeleteForLanding) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSyspageDeleteForLanding
    >([$landing, $syspage, $deleteForLanding], param)
  }
  /**
   * Снимает признак специальной страницы с сайта
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/special-pages/landing-syspage-delete-for-site.html
   */
  public deleteForSite(param: iBXRestParamLandingSyspageDeleteForSite) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSyspageDeleteForSite
    >([$landing, $syspage, $deleteForSite], param)
  }
  /**
   * Возвращает специальные страницы сайта
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/special-pages/landing-syspage-get.html
   */
  public get(param: iBXRestParamLandingSysPageGet) {
    return this.Navvy.simple<
      iBXRestLandingSyspageGetResult,
      iBXRestLandingSyspageGetResult,
      iBXRestParamLandingSysPageGet
    >([$landing, $syspage, $get], param)
  }
  /**
   * Возвращает специальную страницу по коду
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/special-pages/landing-syspage-get-special-page.html
   */
  public getSpecialPage(param: iBXRestParamLandingSyspageGetSpecialPage) {
    return this.Navvy.simple<
      iBXRestLandingSyspageGetSpecialPageResult,
      iBXRestLandingSyspageGetSpecialPageResult,
      iBXRestParamLandingSyspageGetSpecialPage
    >([$landing, $syspage, $getSpecialPage], param)
  }
  /**
   * Назначает страницу специальной
   * @see https://apidocs.bitrix24.ru/api-reference/landing/page/special-pages/landing-syspage-set.html
   */
  public set(param: iBXRestParamLandingSyspageSet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingSyspageSet
    >([$landing, $syspage, $set], param)
  }
}
