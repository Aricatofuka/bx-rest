import { Navvy } from '../../services/navvy'
import type {
  iBXRestCatalogRoundingRuleAddResult,
  iBXRestCatalogRoundingRuleGetFieldsResult,
  iBXRestCatalogRoundingRuleListResult,
  iBXRestParamCatalogRoundingRuleAdd,
  iBXRestParamCatalogRoundingRuleList,
  iBXRestParamCatalogRoundingRuleUpdate
} from '../../typification/rest/catalog/roundingrule'
import { iBXRestParamCatalogGet } from '../../typification/rest/catalog'
import { $add, $catalog, $delete, $get, $getFieldsExact, $list, $roundingRule, $update } from '../../consts/part-name-methods'

export class BXRestNavvyCatalogRoundingRule  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Добавляет правило округления цен
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/rounding-rule/catalog-rounding-rule-add.html
   */
  public add(param: iBXRestParamCatalogRoundingRuleAdd) {
    return this.Navvy.simple<
      iBXRestCatalogRoundingRuleAddResult,
      iBXRestCatalogRoundingRuleAddResult,
      iBXRestParamCatalogRoundingRuleAdd
    >([$catalog, $roundingRule, $add], param)
  }
  /**
   * Удаляет правило округления цен
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/rounding-rule/catalog-rounding-rule-delete.html
   */
  public delete(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      boolean,
      boolean,
      iBXRestParamCatalogGet
    >([$catalog, $roundingRule, $delete], param)
  }
  /**
   * Возвращает правило округления цен по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/rounding-rule/catalog-rounding-rule-get.html
   */
  public get(param: iBXRestParamCatalogGet) {
    return this.Navvy.simple<
      iBXRestCatalogRoundingRuleAddResult,
      iBXRestCatalogRoundingRuleAddResult,
      iBXRestParamCatalogGet
    >([$catalog, $roundingRule, $get], param)
  }
  /**
   * Возвращает описание полей правила округления цен
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/rounding-rule/catalog-rounding-rule-get-fields.html
   */
  public getFields() {
    return this.Navvy.simple<iBXRestCatalogRoundingRuleGetFieldsResult>([$catalog, $roundingRule, $getFieldsExact])
  }
  /**
   * Возвращает список правил округления цен
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/rounding-rule/catalog-rounding-rule-list.html
   */
  public list(param: iBXRestParamCatalogRoundingRuleList = {}) {
    return this.Navvy.pagNavKeyed<
      iBXRestCatalogRoundingRuleListResult,
      iBXRestCatalogRoundingRuleListResult,
      iBXRestParamCatalogRoundingRuleList
    >([$catalog, $roundingRule, $list], param, 'roundingRules')
  }
  /**
   * Обновляет правило округления цен
   * @see https://apidocs.bitrix24.ru/api-reference/catalog/rounding-rule/catalog-rounding-rule-update.html
   */
  public update(param: iBXRestParamCatalogRoundingRuleUpdate) {
    return this.Navvy.simple<
      iBXRestCatalogRoundingRuleAddResult,
      iBXRestCatalogRoundingRuleAddResult,
      iBXRestParamCatalogRoundingRuleUpdate
    >([$catalog, $roundingRule, $update], param)
  }
}
