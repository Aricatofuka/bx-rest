import { Navvy } from '../../../services/navvy'
import type {
  iBXRestParamVoteIntegrationImSend,
  iBXRestVoteIntegrationImSendResult
} from '../../../typification/rest/vote/integration/im'
import { $Im, $Integration, $send, $vote } from '../../../consts/part-name-methods'

export class BXRestNavvyVoteIntegrationIm {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Создаёт и отправляет голосование в чат
   * @see https://apidocs.bitrix24.ru/api-reference/vote/vote.integration.im.send.html
   */
  send(param: iBXRestParamVoteIntegrationImSend) {
    return this.Navvy.simple<
      iBXRestVoteIntegrationImSendResult,
      iBXRestVoteIntegrationImSendResult,
      iBXRestParamVoteIntegrationImSend
    >(
      [$vote, $Integration, $Im, $send], param
    )
  }
}

