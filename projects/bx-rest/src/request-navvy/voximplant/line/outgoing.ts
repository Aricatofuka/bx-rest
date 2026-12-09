import { Navvy } from '../../../services/navvy'
import type { iBXRestParamVoximplantLineOutgoingSet } from '../../../typification/rest/voximplant/line/outgoing'
import { $get, $line, $outgoing, $set, $voximplant } from '../../../consts/part-name-methods'
import { BXRestNavvyVoxImplantLineOutgoingSip } from './outgoing/sip'

export class BXRestNavvyVoxImplantLineOutgoing  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Исходящая SIP-линия по умолчанию (`voximplant.line.outgoing.sip.*`).
   */
  public readonly sip = new BXRestNavvyVoxImplantLineOutgoingSip()

  /**
   * Возвращает идентификатор текущей исходящей линии по умолчанию
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/lines/voximplant-line-outgoing-get.html
   */
  get() {
    return this.Navvy.simple<string>([$voximplant, $line, $outgoing, $get])
  }

  /**
   * Устанавливает исходящую линию по умолчанию
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/lines/voximplant-line-outgoing-set.html
   */
  set(param: iBXRestParamVoximplantLineOutgoingSet) {
    return this.Navvy.simple<number, number, iBXRestParamVoximplantLineOutgoingSet>([$voximplant, $line, $outgoing, $set], param)
  }
}

