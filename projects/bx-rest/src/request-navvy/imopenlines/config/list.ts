import { Navvy } from '../../../services/navvy'
import type {
  iBXRestImopenlinesConfigListGetResult,
  iBXRestParamImopenlinesConfigListGet
} from '../../../typification/rest/imopenlines/config/list'
import { $config, $get, $imopenlines, $list } from '../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesConfigList  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список открытых линий
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/imopenlines-config-list-get.html
   */
  get(param: iBXRestParamImopenlinesConfigListGet = {}) {
    return this.Navvy.simple<
      iBXRestImopenlinesConfigListGetResult,
      iBXRestImopenlinesConfigListGetResult,
      iBXRestParamImopenlinesConfigListGet
    >([$imopenlines, $config, $list, $get], param)
  }
}

