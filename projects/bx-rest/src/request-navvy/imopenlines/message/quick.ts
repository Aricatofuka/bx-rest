import { Navvy } from '../../../services/navvy'
import type { iBXRestParamImopenlinesMessageQuickSave } from '../../../typification/rest/imopenlines/message/quick'
import { $imopenlines, $message, $quick, $save } from '../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesMessageQuick  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Сохраняет сообщение как быстрый ответ
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/messages/imopenlines-message-quick-save.html
   */
  save(param: iBXRestParamImopenlinesMessageQuickSave) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesMessageQuickSave
    >([$imopenlines, $message, $quick, $save], param)
  }
}

