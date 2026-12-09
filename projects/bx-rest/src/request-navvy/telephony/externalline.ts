import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamTelephonyExternalLineAdd,
  iBXRestParamTelephonyExternalLineDelete,
  iBXRestTelephonyExternalLineAddResult,
  iBXRestTelephonyExternalLineDeleteResult,
  iBXRestTelephonyExternalLineGetResult,
  iBXRestTelephonyExternalLineUpdateResult
} from '../../typification/rest/telephony/externalline'
import { $add, $delete, $externalLine, $get, $telephony, $update } from '../../consts/part-name-methods'

export class BXRestNavvyTelephonyExternalLine  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Регистрирует внешнюю линию
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/telephony-external-line-add.html
   */
  add(param: iBXRestParamTelephonyExternalLineAdd) {
    return this.Navvy.simple<
      iBXRestTelephonyExternalLineAddResult,
      iBXRestTelephonyExternalLineAddResult,
      iBXRestParamTelephonyExternalLineAdd
    >([$telephony, $externalLine, $add], param)
  }

  /**
   * Удаляет внешнюю линию
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/telephony-external-line-delete.html
   */
  delete(param: iBXRestParamTelephonyExternalLineDelete) {
    return this.Navvy.simple<
      iBXRestTelephonyExternalLineDeleteResult,
      iBXRestTelephonyExternalLineDeleteResult,
      iBXRestParamTelephonyExternalLineDelete
    >([$telephony, $externalLine, $delete], param)
  }

  /**
   * Возвращает список внешних линий
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/telephony-external-line-get.html
   */
  get() {
    return this.Navvy.simple<iBXRestTelephonyExternalLineGetResult>([$telephony, $externalLine, $get])
  }

  /**
   * Изменяет внешнюю линию
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/telephony-external-line-update.html
   */
  update(param: iBXRestParamTelephonyExternalLineAdd) {
    return this.Navvy.simple<
      iBXRestTelephonyExternalLineUpdateResult,
      iBXRestTelephonyExternalLineUpdateResult,
      iBXRestParamTelephonyExternalLineAdd
    >([$telephony, $externalLine, $update], param)
  }
}

