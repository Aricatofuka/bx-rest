import { Navvy } from '../../../services/navvy'
import type {
  iBXRestImopenlinesSessionModePinAllResult,
  iBXRestParamImopenlinesSessionModePin
} from '../../../typification/rest/imopenlines/session/mode'
import { $imopenlines, $mode, $pin, $pinAll, $session, $silent, $unpinAll } from '../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesSessionMode  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Закрепляет или открепляет выбранный диалог
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-session-mode-pin.html
   */
  pin(param: iBXRestParamImopenlinesSessionModePin) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesSessionModePin
    >([$imopenlines, $session, $mode, $pin], param)
  }

  /**
   * Закрепляет все доступные диалоги за оператором
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-session-mode-pin-all.html
   */
  pinAll() {
    return this.Navvy.simple<iBXRestImopenlinesSessionModePinAllResult>([$imopenlines, $session, $mode, $pinAll])
  }

  /**
   * Включает или выключает скрытый режим диалога
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-session-mode-silent.html
   */
  silent(param: iBXRestParamImopenlinesSessionModePin) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesSessionModePin
    >([$imopenlines, $session, $mode, $silent], param)
  }

  /**
   * Открепляет все закреплённые диалоги оператора
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-session-mode-unpin-all.html
   */
  unpinAll() {
    return this.Navvy.simple<iBXRestImopenlinesSessionModePinAllResult>([$imopenlines, $session, $mode, $unpinAll])
  }
}

