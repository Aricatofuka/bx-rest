import { Navvy } from '../../../services/navvy'
import type { iBXRestImopenlinesConfigPathGetResult } from '../../../typification/rest/imopenlines/config/path'
import { $config, $get, $imopenlines, $path } from '../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesConfigPath  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает ссылку на публичную страницу открытых линий портала
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/imopenlines-config-path-get.html
   */
  get() {
    return this.Navvy.simple<iBXRestImopenlinesConfigPathGetResult>([$imopenlines, $config, $path, $get])
  }
}

