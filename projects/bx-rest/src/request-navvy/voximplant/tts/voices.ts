import { Navvy } from '../../../services/navvy'
import type { iBXRestVoximplantTtsVoicesGetResult } from '../../../typification/rest/voximplant/tts/voices'
import { $get, $tts, $voices, $voximplant } from '../../../consts/part-name-methods'

export class BXRestNavvyVoxImplantTtsVoices  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список доступных голосов для синтеза речи
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/voximplant-tts-voices-get.html
   */
  get() {
    return this.Navvy.simple<iBXRestVoximplantTtsVoicesGetResult>([$voximplant, $tts, $voices, $get])
  }
}

