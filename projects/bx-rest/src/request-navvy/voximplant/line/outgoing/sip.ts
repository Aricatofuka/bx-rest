import { Navvy } from '../../../../services/navvy'
import type { iBXRestParamVoximplantLineOutgoingSipSet } from '../../../../typification/rest/voximplant/line/outgoing/sip'
import { $line, $outgoing, $set, $sip, $voximplant } from '../../../../consts/part-name-methods'

export class BXRestNavvyVoxImplantLineOutgoingSip  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Устанавливает исходящую SIP-линию по умолчанию
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/lines/voximplant-line-outgoing-sip-set.html
   */
  set(param: iBXRestParamVoximplantLineOutgoingSipSet) {
    return this.Navvy.simple<number, number, iBXRestParamVoximplantLineOutgoingSipSet>([$voximplant, $line, $outgoing, $sip, $set], param)
  }
}

