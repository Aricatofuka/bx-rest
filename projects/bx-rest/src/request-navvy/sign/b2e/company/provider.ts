import { Navvy } from '../../../../services/navvy'
import type { iBXRestSignB2eCompanyProviderListResult } from '../../../../typification/rest/sign/b2e/company/provider'
import { iBXRestParamSignB2ECompanyProviderList } from '../../../../typification/rest/sign'
import { $b2e, $company, $list, $provider, $sign } from '../../../../consts/part-name-methods'
import { isFullPage, offsetNav } from '../../../../services/navvy/sequential-navs'
import { SIGN_PROVIDER_MAX_PAGE_SIZE, SIGN_PROVIDER_PAGE_SIZE } from '../../../../consts/page-size'

export class BXRestNavvySignB2ECompanyProvider  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает список провайдеров подписи компании
   * @see https://apidocs.bitrix24.ru/api-reference/sign/sign-b2e-company-provider-list.html
   */
  public list(param: iBXRestParamSignB2ECompanyProviderList) {
    return this.Navvy.pagNavSequential<
      iBXRestSignB2eCompanyProviderListResult,
      iBXRestSignB2eCompanyProviderListResult,
      iBXRestParamSignB2ECompanyProviderList
    >(
      [$sign, $b2e, $company, $provider, $list],
      param,
      offsetNav(
        {
          offset: 'offset',
          limit: 'limit',
          pageSize: SIGN_PROVIDER_PAGE_SIZE,
          maxPageSize: SIGN_PROVIDER_MAX_PAGE_SIZE
        },
        isFullPage
      )
    )
  }
}
