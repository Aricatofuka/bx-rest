import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestImbotV2ChatTextFieldEnabledResult,
  iBXRestParamImbotV2ChatTextFieldEnabled
} from '../../../../typification/rest/imbot/v2/chat/textfield'
import { $Chat, $enabled, $imbot, $textField, $v2 } from '../../../../consts/part-name-methods'

export class BXRestNavvyImBotV2ChatTextField  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Включает или отключает поле ввода текста в чате
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/ui/chat-text-field-enabled.html
   */
  enabled(param: iBXRestParamImbotV2ChatTextFieldEnabled) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatTextFieldEnabledResult,
      iBXRestImbotV2ChatTextFieldEnabledResult,
      iBXRestParamImbotV2ChatTextFieldEnabled
    >([$imbot, $v2, $Chat, $textField, $enabled], param)
  }
}

