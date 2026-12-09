import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamTelephonyCallAttachTranscription,
  iBXRestTelephonyCallAttachTranscriptionResult
} from '../../typification/rest/telephony/call'
import { $attachTranscription, $call, $telephony } from '../../consts/part-name-methods'

export class BXRestNavvyTelephonyCall  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет расшифровку записи к звонку
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/telephony-call-attach-transcription.html
   */
  attachTranscription(param: iBXRestParamTelephonyCallAttachTranscription) {
    return this.Navvy.simple<
      iBXRestTelephonyCallAttachTranscriptionResult,
      iBXRestTelephonyCallAttachTranscriptionResult,
      iBXRestParamTelephonyCallAttachTranscription
    >([$telephony, $call, $attachTranscription], param)
  }
}

