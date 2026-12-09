import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamVoximplantSipAdd,
  iBXRestParamVoximplantSipDelete,
  iBXRestParamVoximplantSipGet,
  iBXRestParamVoximplantSipStatus,
  iBXRestParamVoximplantSipUpdate,
  iBXRestVoximplantSipAddResult,
  iBXRestVoximplantSipGetResult,
  iBXRestVoximplantSipStatusResult
} from '../../typification/rest/voximplant/sip'
import { $add, $delete, $get, $sip, $status, $update, $voximplant } from '../../consts/part-name-methods'
import { BXRestNavvyVoxImplantSipConnector } from './sip/connector'

export class BXRestNavvyVoxImplantSip  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Статус SIP-коннектора (`voximplant.sip.connector.*`).
   */
  public readonly connector = new BXRestNavvyVoxImplantSipConnector()

  /**
   * Создаёт SIP-подключение с привязкой к приложению
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/sip/voximplant-sip-add.html
   */
  add(param: iBXRestParamVoximplantSipAdd) {
    return this.Navvy.simple<
      iBXRestVoximplantSipAddResult,
      iBXRestVoximplantSipAddResult,
      iBXRestParamVoximplantSipAdd
    >([$voximplant, $sip, $add], param)
  }

  /**
   * Удаляет существующее SIP-подключение
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/sip/voximplant-sip-delete.html
   */
  delete(param: iBXRestParamVoximplantSipDelete) {
    return this.Navvy.simple<number, number, iBXRestParamVoximplantSipDelete>([$voximplant, $sip, $delete], param)
  }

  /**
   * Возвращает список SIP-подключений, созданных приложением
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/sip/voximplant-sip-get.html
   */
  get(param: iBXRestParamVoximplantSipGet) {
    return this.Navvy.simple<
      iBXRestVoximplantSipGetResult,
      iBXRestVoximplantSipGetResult,
      iBXRestParamVoximplantSipGet
    >([$voximplant, $sip, $get], param)
  }

  /**
   * Возвращает статус SIP-регистрации для облачной АТС
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/sip/voximplant-sip-status.html
   */
  status(param: iBXRestParamVoximplantSipStatus) {
    return this.Navvy.simple<
      iBXRestVoximplantSipStatusResult,
      iBXRestVoximplantSipStatusResult,
      iBXRestParamVoximplantSipStatus
    >([$voximplant, $sip, $status], param)
  }

  /**
   * Обновляет существующее SIP-подключение
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/sip/voximplant-sip-update.html
   */
  update(param: iBXRestParamVoximplantSipUpdate) {
    return this.Navvy.simple<number, number, iBXRestParamVoximplantSipUpdate>([$voximplant, $sip, $update], param)
  }
}

