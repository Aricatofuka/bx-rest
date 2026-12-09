import { Navvy } from '../../../../services/navvy'
import type {
  iBXRestImbotV2ChatInputActionNotifyResult,
  iBXRestParamImbotV2ChatInputActionNotify
} from '../../../../typification/rest/imbot/v2/chat/inputaction'
import { $Chat, $imbot, $inputAction, $notify, $v2 } from '../../../../consts/part-name-methods'

export class BXRestNavvyImBotV2ChatInputAction  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Показывает индикатор действия бота в чате
   * @see https://apidocs.bitrix24.ru/api-reference/chat-bots/chat-bots-v2/imbot.v2/ui/chat-input-action-notify.html
   */
  notify(param: iBXRestParamImbotV2ChatInputActionNotify) {
    return this.Navvy.simple<
      iBXRestImbotV2ChatInputActionNotifyResult,
      iBXRestImbotV2ChatInputActionNotifyResult,
      iBXRestParamImbotV2ChatInputActionNotify
    >([$imbot, $v2, $Chat, $inputAction, $notify], param)
  }
}

