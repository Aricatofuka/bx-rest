import { Navvy } from '../../../services/navvy'
import type { iBXRestImbotV2RevisionGetResult } from '../../../typification/rest/imbot/v2/revision'
import { $Revision, $get, $imbot, $v2 } from '../../../consts/part-name-methods'

export class BXRestNavvyImBotV2Revision  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает номера ревизий API и клиентских протоколов
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/revision-get.html
   */
  get() {
    return this.Navvy.simple<iBXRestImbotV2RevisionGetResult>([$imbot, $v2, $Revision, $get])
  }
}

