import { Navvy } from '../../services/navvy'
import type { iBXRestParamImopenlinesNetworkJoin } from '../../typification/rest/imopenlines/network'
import { $imopenlines, $join, $network } from '../../consts/part-name-methods'
import { BXRestNavvyImOpenLinesNetworkMessage } from './network/message'

export class BXRestNavvyImOpenLinesNetwork  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Сообщения сети открытых линий (`imopenlines.network.message.*`).
   */
  public readonly message = new BXRestNavvyImOpenLinesNetworkMessage()

  /**
   * Подключает внешнюю открытую линию к порталу
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/imopenlines-network-join.html
   */
  join(param: iBXRestParamImopenlinesNetworkJoin) {
    return this.Navvy.simple<
      number,
      number,
      iBXRestParamImopenlinesNetworkJoin
    >([$imopenlines, $network, $join], param)
  }
}

