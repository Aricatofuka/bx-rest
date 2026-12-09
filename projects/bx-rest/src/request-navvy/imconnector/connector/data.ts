import { Navvy } from '../../../services/navvy'
import type { iBXRestParamImconnectorConnectorDataSet } from '../../../typification/rest/imconnector/connector/data'
import { $connector, $data, $imconnector, $set } from '../../../consts/part-name-methods'

export class BXRestNavvyImConnectorConnectorData  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Изменяет настройки коннектора
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/imconnector/imconnector-connector-data-set.html
   */
  set(param: iBXRestParamImconnectorConnectorDataSet) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamImconnectorConnectorDataSet>([$imconnector, $connector, $data, $set], param)
  }
}

