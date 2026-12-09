import { Navvy } from '../../../services/navvy'
import type { iBXRestParamImopenlinesNetworkMessageAdd } from '../../../typification/rest/imopenlines/network/message'
import { $add, $imopenlines, $message, $network } from '../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesNetworkMessage  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Отправляет сообщение пользователю от имени открытой линии
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/imopenlines-network-message-add.html
   */
  add(param: iBXRestParamImopenlinesNetworkMessageAdd) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesNetworkMessageAdd
    >([$imopenlines, $network, $message, $add], param)
  }
}

