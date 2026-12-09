import { Navvy } from '../../../services/navvy'
import { iBXRestCrmObject, iBXRestCrmParams } from '../../../typification/rest/crm'
import { $activity, $call, $crm, $getTranscript } from '../../../consts/part-name-methods'

export class BXRestNavvyCrmActivityCall  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает готовую расшифровку звонка
   */
  getTranscript(param: iBXRestCrmParams) {
    return this.Navvy.simple<iBXRestCrmObject, iBXRestCrmObject, iBXRestCrmParams>([$crm, $activity, $call, $getTranscript], param)
  }
}

