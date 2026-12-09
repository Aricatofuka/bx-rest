import { Navvy } from '../../../services/navvy'
import type { iBXRestParamImopenlinesCrmMessageAdd } from '../../../typification/rest/imopenlines/crm/message'
import { $add, $crm, $imopenlines, $message } from '../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesCrmMessage  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Отправляет сообщение в открытую линию
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/messages/imopenlines-crm-message-add.html
   */
  add(param: iBXRestParamImopenlinesCrmMessageAdd) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamImopenlinesCrmMessageAdd
    >([$imopenlines, $crm, $message, $add], param)
  }
}

