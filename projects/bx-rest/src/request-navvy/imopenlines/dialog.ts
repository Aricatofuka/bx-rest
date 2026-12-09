import { Navvy } from '../../services/navvy'
import type {
  iBXRestImopenlinesDialogGetResult,
  iBXRestParamImopenlinesDialogGet
} from '../../typification/rest/imopenlines/dialog'
import { $dialog, $get, $imopenlines } from '../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesDialog  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает данные диалога оператора
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-dialog-get.html
   */
  get(param: iBXRestParamImopenlinesDialogGet) {
    return this.Navvy.simple<
      iBXRestImopenlinesDialogGetResult,
      iBXRestImopenlinesDialogGetResult,
      iBXRestParamImopenlinesDialogGet
    >([$imopenlines, $dialog, $get], param)
  }
}

