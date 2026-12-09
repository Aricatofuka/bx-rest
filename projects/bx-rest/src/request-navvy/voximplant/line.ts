import { Navvy } from '../../services/navvy'
import type { iBXRestVoximplantLineGetResult } from '../../typification/rest/voximplant/line'
import { $get, $line, $voximplant } from '../../consts/part-name-methods'
import { BXRestNavvyVoxImplantLineOutgoing } from './line/outgoing'

export class BXRestNavvyVoxImplantLine  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Исходящая линия по умолчанию (`voximplant.line.outgoing.*`).
   */
  public readonly outgoing = new BXRestNavvyVoxImplantLineOutgoing()

  /**
   * Возвращает список доступных исходящих линий
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/lines/voximplant-line-get.html
   */
  get() {
    return this.Navvy.simple<iBXRestVoximplantLineGetResult>([$voximplant, $line, $get])
  }
}

