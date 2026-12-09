import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamVoximplantInfocallStartwithsound,
  iBXRestParamVoximplantInfocallStartwithtext,
  iBXRestVoximplantInfocallStartwithsoundResult
} from '../../typification/rest/voximplant/infocall'
import { $infocall, $startwithsound, $startwithtext, $voximplant } from '../../consts/part-name-methods'

export class BXRestNavvyVoxImplantInfoCall  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Запускает автозвонок и воспроизводит MP3-файл по URL
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/voximplant-infocall-start-with-sound.html
   */
  startwithsound(param: iBXRestParamVoximplantInfocallStartwithsound) {
    return this.Navvy.simple<
      iBXRestVoximplantInfocallStartwithsoundResult,
      iBXRestVoximplantInfocallStartwithsoundResult,
      iBXRestParamVoximplantInfocallStartwithsound
    >([$voximplant, $infocall, $startwithsound], param)
  }

  /**
   * Запускает автозвонок с синтезом речи заданного текста
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/voximplant-infocall-start-with-text.html
   */
  startwithtext(param: iBXRestParamVoximplantInfocallStartwithtext) {
    return this.Navvy.simple<
      iBXRestVoximplantInfocallStartwithsoundResult,
      iBXRestVoximplantInfocallStartwithsoundResult,
      iBXRestParamVoximplantInfocallStartwithtext
    >([$voximplant, $infocall, $startwithtext], param)
  }
}

