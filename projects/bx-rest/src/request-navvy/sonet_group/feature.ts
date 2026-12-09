import {
  $access,
  $feature,
  $sonet_group
} from '../../consts/part-name-methods'
import { Navvy } from '../../services/navvy'
import { iBXRestParamSonetGroupFeatureAccess } from '../../typification/rest/sonet_group'

export class BXRestNavvySonetGroupFeature {
  private readonly Navvy = Navvy.forCurrentContext()
  private readonly url = {
    access: [$sonet_group, $feature, $access]
  }

  /**
   * Проверяет права текущего пользователя на функциональность группы
   */
  access(param: iBXRestParamSonetGroupFeatureAccess) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamSonetGroupFeatureAccess
    >(this.url.access, param)
  }
}
