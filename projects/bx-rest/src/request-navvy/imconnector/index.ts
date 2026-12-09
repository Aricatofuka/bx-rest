import { Navvy } from '../../services/navvy'
import type {
  iBXRestImconnectorListResult,
  iBXRestImconnectorRegisterResult,
  iBXRestImconnectorStatusResult,
  iBXRestImconnectorUnregisterResult,
  iBXRestParamImconnectorActivate,
  iBXRestParamImconnectorRegister,
  iBXRestParamImconnectorUnregister
} from '../../typification/rest/imconnector/index'
import { iBXRestParamImConnectorStatus } from '../../typification/rest/imconnector'
import { $activate, $imconnector, $list, $register, $status, $unregister } from '../../consts/part-name-methods'
import { BXRestNavvyImConnectorChat } from './chat'
import { BXRestNavvyImConnectorConnector } from './connector'
import { BXRestNavvyImConnectorDelete } from './delete'
import { BXRestNavvyImConnectorSend } from './send'
import { BXRestNavvyImConnectorUpdate } from './update'

export class BXRestNavvyImConnector  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Название чата коннектора (`imconnector.chat.*`).
   */
  public readonly chat = new BXRestNavvyImConnectorChat()
  /**
   * Настройки коннектора (`imconnector.connector.*`).
   */
  public readonly connector = new BXRestNavvyImConnectorConnector()
  /**
   * Удаление отправленных сообщений (`imconnector.delete.*`).
   */
  public readonly delete = new BXRestNavvyImConnectorDelete()
  /**
   * Отправка сообщений через коннектор (`imconnector.send.*`).
   */
  public readonly send = new BXRestNavvyImConnectorSend()
  /**
   * Изменение отправленных сообщений (`imconnector.update.*`).
   */
  public readonly update = new BXRestNavvyImConnectorUpdate()

  /**
   * Активирует коннектор
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/imconnector/imconnector-activate.html
   */
  activate(param: iBXRestParamImconnectorActivate) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamImconnectorActivate>([$imconnector, $activate], param)
  }

  /**
   * Возвращает список коннекторов
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/imconnector/imconnector-list.html
   */
  list() {
    return this.Navvy.simple<iBXRestImconnectorListResult>([$imconnector, $list])
  }

  /**
   * Регистрирует коннектор открытых линий
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/imconnector/imconnector-register.html
   */
  register(param: iBXRestParamImconnectorRegister) {
    return this.Navvy.simple<
      iBXRestImconnectorRegisterResult,
      iBXRestImconnectorRegisterResult,
      iBXRestParamImconnectorRegister
    >([$imconnector, $register], param)
  }

  /**
   * Возвращает статус коннектора
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/imconnector/imconnector-status.html
   */
  status(param: iBXRestParamImConnectorStatus) {
    return this.Navvy.simple<
      iBXRestImconnectorStatusResult,
      iBXRestImconnectorStatusResult,
      iBXRestParamImConnectorStatus
    >([$imconnector, $status], param)
  }

  /**
   * Отменяет регистрацию коннектора
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/imconnector/imconnector-unregister.html
   */
  unregister(param: iBXRestParamImconnectorUnregister) {
    return this.Navvy.simple<
      iBXRestImconnectorUnregisterResult,
      iBXRestImconnectorUnregisterResult,
      iBXRestParamImconnectorUnregister
    >([$imconnector, $unregister], param)
  }
}
