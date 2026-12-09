import { Navvy } from '../../services/navvy'
import type { iBXRestImopenlinesRevisionGetResult } from '../../typification/rest/imopenlines/revision'
import { $get, $imopenlines, $revision } from '../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesRevision  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает информацию о ревизиях API
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/imopenlines-revision-get.html
   */
  get() {
    return this.Navvy.simple<iBXRestImopenlinesRevisionGetResult>([$imopenlines, $revision, $get])
  }
}

