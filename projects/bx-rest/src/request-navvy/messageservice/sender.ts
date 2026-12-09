import { Navvy } from '../../services/navvy'
import type {
  iBXRestMessageserviceSenderListResult,
  iBXRestParamMessageserviceSenderAdd,
  iBXRestParamMessageserviceSenderDelete,
  iBXRestParamMessageserviceSenderUpdate
} from '../../typification/rest/messageservice/sender'
import { $add, $delete, $list, $messageservice, $sender, $update } from '../../consts/part-name-methods'

export class BXRestNavvyMessageServiceSender {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Регистрирует СМС-провайдер или провайдер сообщений
   * @see https://apidocs.bitrix24.ru/api-reference/messageservice/messageservice-sender-add.html
   */
  add(param: iBXRestParamMessageserviceSenderAdd) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamMessageserviceSenderAdd>(
      [$messageservice, $sender, $add], param
    )
  }

  /**
   * Удаляет СМС-провайдер или провайдер сообщений
   * @see https://apidocs.bitrix24.ru/api-reference/messageservice/messageservice-sender-delete.html
   */
  delete(param: iBXRestParamMessageserviceSenderDelete) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamMessageserviceSenderDelete>(
      [$messageservice, $sender, $delete], param
    )
  }

  /**
   * Возвращает список СМС-провайдеров или провайдеров сообщений
   * @see https://apidocs.bitrix24.ru/api-reference/messageservice/messageservice-sender-list.html
   */
  list() {
    return this.Navvy.simple<iBXRestMessageserviceSenderListResult>([$messageservice, $sender, $list])
  }

  /**
   * Обновляет СМС-провайдер или провайдер сообщений
   * @see https://apidocs.bitrix24.ru/api-reference/messageservice/messageservice-sender-update.html
   */
  update(param: iBXRestParamMessageserviceSenderUpdate) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamMessageserviceSenderUpdate>(
      [$messageservice, $sender, $update], param
    )
  }
}

