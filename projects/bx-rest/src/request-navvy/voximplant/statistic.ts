import { Navvy } from '../../services/navvy'
import type {
  iBXRestParamVoximplantStatisticGet,
  iBXRestVoximplantStatisticGetResult
} from '../../typification/rest/voximplant/statistic'
import { $get, $statistic, $voximplant } from '../../consts/part-name-methods'

export class BXRestNavvyVoxImplantStatistic  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список звонков
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/voximplant-statistic-get.html
   */
  get(param: iBXRestParamVoximplantStatisticGet = {}) {
    return this.Navvy.simple<
      iBXRestVoximplantStatisticGetResult,
      iBXRestVoximplantStatisticGetResult,
      iBXRestParamVoximplantStatisticGet
    >([$voximplant, $statistic, $get], param)
  }
}

