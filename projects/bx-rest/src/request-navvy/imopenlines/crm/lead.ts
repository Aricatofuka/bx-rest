import { Navvy } from '../../../services/navvy'
import type { iBXRestParamImopenlinesCrmLeadCreate } from '../../../typification/rest/imopenlines/crm/lead'
import { $create, $crm, $imopenlines, $lead } from '../../../consts/part-name-methods'

export class BXRestNavvyImOpenLinesCrmLead  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Создаёт лид CRM по диалогу
   * @see https://apidocs.bitrix24.ru/api-reference/imopenlines/openlines/sessions/imopenlines-crm-lead-create.html
   */
  create(param: iBXRestParamImopenlinesCrmLeadCreate) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamImopenlinesCrmLeadCreate
    >([$imopenlines, $crm, $lead, $create], param)
  }
}

