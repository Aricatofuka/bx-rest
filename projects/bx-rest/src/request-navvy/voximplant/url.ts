import { Navvy } from '../../services/navvy'
import type { iBXRestVoximplantUrlGetResult } from '../../typification/rest/voximplant/url'
import { $get, $url, $voximplant } from '../../consts/part-name-methods'

export class BXRestNavvyVoxImplantUrl  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает ссылки для навигации по страницам телефонии
   * @see https://apidocs.bitrix24.ru/api-reference/telephony/voximplant/voximplant-url-get.html
   */
  get() {
    return this.Navvy.simple<iBXRestVoximplantUrlGetResult>([$voximplant, $url, $get])
  }
}

