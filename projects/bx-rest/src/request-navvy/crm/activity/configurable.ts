import { Navvy } from '../../../services/navvy'
import { iBXRestCrmObject, iBXRestCrmParams, iBXRestParamCrmId } from '../../../typification/rest/crm'
import { $activity, $add, $configurable, $crm, $get, $update } from '../../../consts/part-name-methods'

export class BXRestNavvyCrmActivityConfigurable  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет настраиваемое дело
   */
  add(param: iBXRestCrmParams) {
    return this.Navvy.simple<iBXRestCrmObject, iBXRestCrmObject, iBXRestCrmParams>([$crm, $activity, $configurable, $add], param)
  }

  /**
   * Возвращает настраиваемое дело по идентификатору
   */
  get(param: iBXRestParamCrmId) {
    return this.Navvy.simple<iBXRestCrmObject, iBXRestCrmObject, iBXRestParamCrmId>([$crm, $activity, $configurable, $get], param)
  }

  /**
   * Обновляет настраиваемое дело
   */
  update(param: iBXRestCrmParams) {
    return this.Navvy.simple<iBXRestCrmObject, iBXRestCrmObject, iBXRestCrmParams>([$crm, $activity, $configurable, $update], param)
  }
}

