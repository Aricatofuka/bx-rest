import { Navvy } from '../../../services/navvy'
import type { iBXRestVoximplantSipConnectorStatusResult } from '../../../typification/rest/voximplant/sip/connector'
import { $connector, $sip, $status, $voximplant } from '../../../consts/part-name-methods'

export class BXRestNavvyVoxImplantSipConnector  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает текущий статус SIP-коннектора
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/sip/voximplant-sip-connector-status.html
   */
  status() {
    return this.Navvy.simple<iBXRestVoximplantSipConnectorStatusResult>([$voximplant, $sip, $connector, $status])
  }
}

