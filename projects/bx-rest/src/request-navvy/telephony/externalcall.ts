import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamTelephonyExternalCallAttachRecord,
  iBXRestParamTelephonyExternalCallFinish,
  iBXRestParamTelephonyExternalCallHide,
  iBXRestParamTelephonyExternalCallRegister,
  iBXRestParamTelephonyExternalCallSearchCrmEntities,
  iBXRestTelephonyExternalCallAttachRecordResult,
  iBXRestTelephonyExternalCallFinishResult,
  iBXRestTelephonyExternalCallRegisterResult,
  iBXRestTelephonyExternalCallSearchCrmEntitiesResult
} from '../../typification/rest/telephony/externalcall'
import { $attachRecord, $externalCall, $finish, $hide, $register, $searchCrmEntities, $show, $telephony } from '../../consts/part-name-methods'

export class BXRestNavvyTelephonyExternalCall  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Прикрепляет запись звонка
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/telephony-external-call-attach-record.html
   */
  attachRecord(param: iBXRestParamTelephonyExternalCallAttachRecord) {
    return this.Navvy.simple<
      iBXRestTelephonyExternalCallAttachRecordResult,
      iBXRestTelephonyExternalCallAttachRecordResult,
      iBXRestParamTelephonyExternalCallAttachRecord
    >([$telephony, $externalCall, $attachRecord], param)
  }

  /**
   * Завершает звонок
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/telephony-external-call-finish.html
   */
  finish(param: iBXRestParamTelephonyExternalCallFinish) {
    return this.Navvy.simple<
      iBXRestTelephonyExternalCallFinishResult,
      iBXRestTelephonyExternalCallFinishResult,
      iBXRestParamTelephonyExternalCallFinish
    >([$telephony, $externalCall, $finish], param)
  }

  /**
   * Скрывает карточку звонка у пользователя
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/telephony-external-call-hide.html
   */
  hide(param: iBXRestParamTelephonyExternalCallHide) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamTelephonyExternalCallHide>([$telephony, $externalCall, $hide], param)
  }

  /**
   * Регистрирует начало звонка
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/telephony-external-call-register.html
   */
  register(param: iBXRestParamTelephonyExternalCallRegister) {
    return this.Navvy.simple<
      iBXRestTelephonyExternalCallRegisterResult,
      iBXRestTelephonyExternalCallRegisterResult,
      iBXRestParamTelephonyExternalCallRegister
    >([$telephony, $externalCall, $register], param)
  }

  /**
   * Ищет клиентские объекты CRM по номеру телефона
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/telephony-external-call-search-crm-entities.html
   */
  searchCrmEntities(param: iBXRestParamTelephonyExternalCallSearchCrmEntities) {
    return this.Navvy.simple<
      iBXRestTelephonyExternalCallSearchCrmEntitiesResult,
      iBXRestTelephonyExternalCallSearchCrmEntitiesResult,
      iBXRestParamTelephonyExternalCallSearchCrmEntities
    >([$telephony, $externalCall, $searchCrmEntities], param)
  }

  /**
   * Открывает карточку звонка у пользователя
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/telephony-external-call-show.html
   */
  show(param: iBXRestParamTelephonyExternalCallHide) {
    return this.Navvy.simple<boolean, boolean, iBXRestParamTelephonyExternalCallHide>([$telephony, $externalCall, $show], param)
  }
}

