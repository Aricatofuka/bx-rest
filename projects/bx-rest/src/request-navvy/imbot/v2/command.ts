import { Navvy } from '../../../services/navvy'
import type {
  iBXRestImbotV2CommandAnswerResult,
  iBXRestImbotV2CommandListResult,
  iBXRestImbotV2CommandRegisterResult,
  iBXRestParamImbotV2CommandAnswer,
  iBXRestParamImbotV2CommandRegister,
  iBXRestParamImbotV2CommandUnregister,
  iBXRestParamImbotV2CommandUpdate
} from '../../../typification/rest/imbot/v2/command'
import { iBXRestParamImBotCommandList } from '../../../typification/rest/imbot'
import { $Command, $answer, $imbot, $list, $register, $unregister, $update, $v2 } from '../../../consts/part-name-methods'

export class BXRestNavvyImBotV2Command  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Отвечает на вызов слэш-команды
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/commands/command-answer.html
   */
  answer(param: iBXRestParamImbotV2CommandAnswer) {
    return this.Navvy.simple<
      iBXRestImbotV2CommandAnswerResult,
      iBXRestImbotV2CommandAnswerResult,
      iBXRestParamImbotV2CommandAnswer
    >([$imbot, $v2, $Command, $answer], param)
  }

  /**
   * Возвращает список команд бота
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/commands/command-list.html
   */
  list(param: iBXRestParamImBotCommandList) {
    return this.Navvy.simple<
      iBXRestImbotV2CommandListResult,
      iBXRestImbotV2CommandListResult,
      iBXRestParamImBotCommandList
    >([$imbot, $v2, $Command, $list], param)
  }

  /**
   * Регистрирует слэш-команду
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/commands/command-register.html
   */
  register(param: iBXRestParamImbotV2CommandRegister) {
    return this.Navvy.simple<
      iBXRestImbotV2CommandRegisterResult,
      iBXRestImbotV2CommandRegisterResult,
      iBXRestParamImbotV2CommandRegister
    >([$imbot, $v2, $Command, $register], param)
  }

  /**
   * Удаляет слэш-команду
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/commands/command-unregister.html
   */
  unregister(param: iBXRestParamImbotV2CommandUnregister) {
    return this.Navvy.simple<
      iBXRestImbotV2CommandAnswerResult,
      iBXRestImbotV2CommandAnswerResult,
      iBXRestParamImbotV2CommandUnregister
    >([$imbot, $v2, $Command, $unregister], param)
  }

  /**
   * Обновляет слэш-команду
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/commands/command-update.html
   */
  update(param: iBXRestParamImbotV2CommandUpdate) {
    return this.Navvy.simple<
      iBXRestImbotV2CommandRegisterResult,
      iBXRestImbotV2CommandRegisterResult,
      iBXRestParamImbotV2CommandUpdate
    >([$imbot, $v2, $Command, $update], param)
  }
}
