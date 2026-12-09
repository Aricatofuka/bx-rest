import { Navvy } from '../../../services/navvy'
import type { iBXRestParamMessageserviceMessageStatusUpdate } from '../../../typification/rest/messageservice/message/status'
import { $message, $messageservice, $status, $update } from '../../../consts/part-name-methods'

export class BXRestNavvyMessageServiceMessageStatus {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Обновляет статус доставки сообщения
   * @see https://apidocs.bitrix24.ru/api-reference/messageservice/messageservice-message-status-update.html
   */
  update(param: iBXRestParamMessageserviceMessageStatusUpdate) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamMessageserviceMessageStatusUpdate>(
      [$messageservice, $message, $status, $update], param
    )
  }
}

