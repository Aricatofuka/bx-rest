import { Navvy } from '../../../services/navvy'
import type {
  iBXRestImV2EventGetResult,
  iBXRestParamImV2EventGet
} from '../../../typification/rest/im/v2/event'
import { $Event, $get, $im, $subscribe, $unsubscribe, $v2 } from '../../../consts/part-name-methods'

export class BXRestNavvyImV2Event  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает накопленные события в режиме polling
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/im.v2/events/event-get.html
   */
  get(param: iBXRestParamImV2EventGet = {}) {
    return this.Navvy.simple<
      iBXRestImV2EventGetResult,
      iBXRestImV2EventGetResult,
      iBXRestParamImV2EventGet
    >([$im, $v2, $Event, $get], param)
  }

  /**
   * Подписывает текущего пользователя на запись событий
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/im.v2/events/event-subscribe.html
   */
  subscribe() {
    return this.Navvy.simple<boolean>([$im, $v2, $Event, $subscribe])
  }

  /**
   * Отписывает текущего пользователя от записи событий
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/im.v2/events/event-unsubscribe.html
   */
  unsubscribe() {
    return this.Navvy.simple<boolean>([$im, $v2, $Event, $unsubscribe])
  }
}

