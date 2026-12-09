import { Navvy } from '../../../services/navvy'
import type {
  iBXRestImbotV2BotGetResult,
  iBXRestImbotV2BotListResult,
  iBXRestImbotV2BotRegisterResult,
  iBXRestImbotV2BotUnregisterResult,
  iBXRestImbotV2BotUpdateResult,
  iBXRestParamImbotV2BotList,
  iBXRestParamImbotV2BotRegister,
  iBXRestParamImbotV2BotUnregister,
  iBXRestParamImbotV2BotUpdate
} from '../../../typification/rest/imbot/v2/bot'
import { iBXRestParamImBotBotGet } from '../../../typification/rest/imbot'
import { $Bot, $get, $imbot, $list, $register, $unregister, $update, $v2 } from '../../../consts/part-name-methods'
import { offsetNav } from '../../../services/navvy/sequential-navs'
import { PAGE_SIZE } from '../../../consts/page-size'

export class BXRestNavvyImBotV2Bot  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает информацию о боте
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/bots/bot-get.html
   */
  get(param: iBXRestParamImBotBotGet) {
    return this.Navvy.simple<
      iBXRestImbotV2BotGetResult,
      iBXRestImbotV2BotGetResult,
      iBXRestParamImBotBotGet
    >([$imbot, $v2, $Bot, $get], param)
  }

  /**
   * Возвращает список ботов приложения
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/bots/bot-list.html
   */
  list(param: iBXRestParamImbotV2BotList = {}) {
    return this.Navvy.pagNavSequential<
      iBXRestImbotV2BotListResult,
      iBXRestImbotV2BotListResult,
      iBXRestParamImbotV2BotList
    >(
      [$imbot, $v2, $Bot, $list],
      param,
      offsetNav(
        { offset: 'offset', limit: 'limit', pageSize: PAGE_SIZE },
        result => result?.['hasNextPage'] === true,
        { keys: ['bots', 'users'] }
      )
    )
  }

  /**
   * Регистрирует нового бота
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/bots/bot-register.html
   */
  register(param: iBXRestParamImbotV2BotRegister) {
    return this.Navvy.simple<
      iBXRestImbotV2BotRegisterResult,
      iBXRestImbotV2BotRegisterResult,
      iBXRestParamImbotV2BotRegister
    >([$imbot, $v2, $Bot, $register], param)
  }

  /**
   * Удаляет бота
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/bots/bot-unregister.html
   */
  unregister(param: iBXRestParamImbotV2BotUnregister) {
    return this.Navvy.simple<
      iBXRestImbotV2BotUnregisterResult,
      iBXRestImbotV2BotUnregisterResult,
      iBXRestParamImbotV2BotUnregister
    >([$imbot, $v2, $Bot, $unregister], param)
  }

  /**
   * Обновляет свойства бота
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/bots/bot-update.html
   */
  update(param: iBXRestParamImbotV2BotUpdate) {
    return this.Navvy.simple<
      iBXRestImbotV2BotUpdateResult,
      iBXRestImbotV2BotUpdateResult,
      iBXRestParamImbotV2BotUpdate
    >([$imbot, $v2, $Bot, $update], param)
  }
}
