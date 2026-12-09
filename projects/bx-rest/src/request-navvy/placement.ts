import { Navvy } from '../services/navvy'
import type {
  iBXRestParamPlacementBind,
  iBXRestParamPlacementList,
  iBXRestParamPlacementUnbind,
  iBXRestPlacementGetResult,
  iBXRestPlacementListResult,
  iBXRestPlacementUnbindResult
} from '../typification/rest/placement'
import { $bind, $get, $list, $placement, $unbind } from '../consts/part-name-methods'

export class BXRestNavvyPlacement {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Регистрирует обработчик виджета в указанной точке встраивания
   * @see https://apidocs.bitrix24.ru/api-reference/widgets/placement-bind.html
   */
  public bind(param: iBXRestParamPlacementBind) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamPlacementBind
    >([$placement, $bind], param)
  }
  /**
   * Возвращает обработчики, зарегистрированные приложением
   * @see https://apidocs.bitrix24.ru/api-reference/widgets/placement-get.html
   */
  public get() {
    return this.Navvy.simple<iBXRestPlacementGetResult>([$placement, $get])
  }
  /**
   * Возвращает точки встраивания, доступные приложению
   * @see https://apidocs.bitrix24.ru/api-reference/widgets/placement-list.html
   */
  public list(param: iBXRestParamPlacementList = {}) {
    return this.Navvy.simple<
      iBXRestPlacementListResult,
      iBXRestPlacementListResult,
      iBXRestParamPlacementList
    >([$placement, $list], param)
  }
  /**
   * Удаляет регистрацию обработчика виджета
   * @see https://apidocs.bitrix24.ru/api-reference/widgets/placement-unbind.html
   */
  public unbind(param: iBXRestParamPlacementUnbind) {
    return this.Navvy.simple<
      iBXRestPlacementUnbindResult,
      iBXRestPlacementUnbindResult,
      iBXRestParamPlacementUnbind
    >([$placement, $unbind], param)
  }
}
