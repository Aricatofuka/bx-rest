import { Navvy } from '../../services/navvy'
import type {
  iBXRestLandingTemplateGetLandingRefResult,
  iBXRestLandingTemplateGetListResult,
  iBXRestParamLandingTemplateGetLandingRef,
  iBXRestParamLandingTemplateGetList,
  iBXRestParamLandingTemplateSetLandingRef
} from '../../typification/rest/landing/template'
import { $getLandingRef, $getList, $getSiteRef, $landing, $setLandingRef, $setSiteRef, $template } from '../../consts/part-name-methods'

export class BXRestNavvyLandingTemplate  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает включаемые области для страницы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/template/landing-template-get-landing-ref.html
   */
  public getLandingRef(param: iBXRestParamLandingTemplateGetLandingRef) {
    return this.Navvy.simple<
      iBXRestLandingTemplateGetLandingRefResult,
      iBXRestLandingTemplateGetLandingRefResult,
      iBXRestParamLandingTemplateGetLandingRef
    >([$landing, $template, $getLandingRef], param)
  }
  /**
   * Возвращает список шаблонов представления
   * @see https://apidocs.bitrix24.ru/api-reference/landing/template/landing-template-get-list.html
   */
  public getList(param: iBXRestParamLandingTemplateGetList = {}) {
    return this.Navvy.simple<
      iBXRestLandingTemplateGetListResult,
      iBXRestLandingTemplateGetListResult,
      iBXRestParamLandingTemplateGetList
    >([$landing, $template, $getList], param)
  }
  /**
   * Возвращает включаемые области для сайта
   * @see https://apidocs.bitrix24.ru/api-reference/landing/template/landing-template-get-site-ref.html
   */
  public getSiteRef(param: iBXRestParamLandingTemplateGetLandingRef) {
    return this.Navvy.simple<
      iBXRestLandingTemplateGetLandingRefResult,
      iBXRestLandingTemplateGetLandingRefResult,
      iBXRestParamLandingTemplateGetLandingRef
    >([$landing, $template, $getSiteRef], param)
  }
  /**
   * Устанавливает включаемые области для страницы
   * @see https://apidocs.bitrix24.ru/api-reference/landing/template/landing-template-set-landing-ref.html
   */
  public setLandingRef(param: iBXRestParamLandingTemplateSetLandingRef) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingTemplateSetLandingRef
    >([$landing, $template, $setLandingRef], param)
  }
  /**
   * Устанавливает включаемые области для сайта
   * @see https://apidocs.bitrix24.ru/api-reference/landing/template/landing-template-set-site-ref.html
   */
  public setSiteRef(param: iBXRestParamLandingTemplateSetLandingRef) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingTemplateSetLandingRef
    >([$landing, $template, $setSiteRef], param)
  }
}

