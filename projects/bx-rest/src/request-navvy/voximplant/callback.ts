import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamVoximplantCallbackStart,
  iBXRestVoximplantCallbackStartResult
} from '../../typification/rest/voximplant/callback'
import { $callback, $start, $voximplant } from '../../consts/part-name-methods'

export class BXRestNavvyVoxImplantCallback  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Запускает обратный звонок
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/voximplant-callback-start.html
   */
  start(param: iBXRestParamVoximplantCallbackStart) {
    return this.Navvy.simple<
      iBXRestVoximplantCallbackStartResult,
      iBXRestVoximplantCallbackStartResult,
      iBXRestParamVoximplantCallbackStart
    >([$voximplant, $callback, $start], param)
  }
}

