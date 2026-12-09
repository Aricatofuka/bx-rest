import { Navvy } from '../../services/navvy'
import type {
  iBXRestLandingRepowidgetGetlistResult,
  iBXRestParamLandingRepowidgetDebug,
  iBXRestParamLandingRepowidgetGetlist,
  iBXRestParamLandingRepowidgetRegister,
  iBXRestParamLandingRepowidgetUnregister
} from '../../typification/rest/landing/repowidget'
import { $debug, $getlist, $landing, $register, $repowidget, $unregister } from '../../consts/part-name-methods'

export class BXRestNavvyLandingRepoWidget  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Включает режим отладки виджета
   * @see https://apidocs.bitrix24.ru/api-reference/vibe/landing-repowidget-debug.html
   */
  public debug(param: iBXRestParamLandingRepowidgetDebug) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingRepowidgetDebug
    >([$landing, $repowidget, $debug], param)
  }
  /**
   * Возвращает список виджетов
   * @see https://apidocs.bitrix24.ru/api-reference/vibe/landing-repowidget-get-list.html
   */
  public getList(param: iBXRestParamLandingRepowidgetGetlist = {}) {
    return this.Navvy.simple<
      iBXRestLandingRepowidgetGetlistResult,
      iBXRestLandingRepowidgetGetlistResult,
      iBXRestParamLandingRepowidgetGetlist
    >([$landing, $repowidget, $getlist], param)
  }
  /**
   * Добавляет виджет на стартовую страницу
   * @see https://apidocs.bitrix24.ru/api-reference/vibe/landing-repowidget-register.html
   */
  public register(param: iBXRestParamLandingRepowidgetRegister) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamLandingRepowidgetRegister
    >([$landing, $repowidget, $register], param)
  }
  /**
   * Удаляет виджет
   * @see https://apidocs.bitrix24.ru/api-reference/vibe/landing-repowidget-unregister.html
   */
  public unregister(param: iBXRestParamLandingRepowidgetUnregister) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamLandingRepowidgetUnregister
    >([$landing, $repowidget, $unregister], param)
  }
}

