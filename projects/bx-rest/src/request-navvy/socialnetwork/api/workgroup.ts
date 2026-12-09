import {
  $api,
  $get,
  $list,
  $socialnetwork,
  $workgroup
} from '../../../consts/part-name-methods'
import { Navvy } from '../../../services/navvy'
import {
  iBXRestParamSocialNetworkWorkgroupGet,
  iBXRestParamSocialNetworkWorkgroupList,
  iBXRestSocialNetworkWorkgroup
} from '../../../typification/rest/socialnetwork'

export class BXRestNavvySocialNetworkApiWorkgroup {
  private readonly Navvy = Navvy.forCurrentContext()
  private readonly url = {
    get: [$socialnetwork, $api, $workgroup, $get],
    list: [$socialnetwork, $api, $workgroup, $list]
  }

  /**
   * Возвращает данные рабочей группы
   */
  get(param: iBXRestParamSocialNetworkWorkgroupGet) {
    return this.Navvy.simple<
      iBXRestSocialNetworkWorkgroup,
      iBXRestSocialNetworkWorkgroup,
      iBXRestParamSocialNetworkWorkgroupGet
    >(this.url.get, param)
  }

  /**
   * Возвращает список рабочих групп
   */
  list(param: iBXRestParamSocialNetworkWorkgroupList = {}) {
    return this.Navvy.pagNavResultKey<
      iBXRestSocialNetworkWorkgroup,
      iBXRestSocialNetworkWorkgroup,
      iBXRestParamSocialNetworkWorkgroupList,
      'workgroups'
    >(this.url.list, param, 'workgroups')
  }
}
