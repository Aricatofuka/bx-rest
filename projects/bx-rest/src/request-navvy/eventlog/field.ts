import { Navvy } from '../../services/navvy'
import type {
  iBXRestMainEventlogFieldGetResult,
  iBXRestMainEventlogFieldListResult,
  iBXRestParamMainEventlogFieldList
} from '../../typification/rest/eventlog/field'
import { iBXRestParamEventLogFieldGet } from '../../typification/rest/eventlog'
import { $eventlog, $field, $get, $list, $main } from '../../consts/part-name-methods'

export class BXRestNavvyEventLogField  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Возвращает описание поля записи журнала событий по имени
   * @see https://apidocs.bitrix24.ru/api-reference/event-log/main-eventlog-field-get.html
   */
  public get(param: iBXRestParamEventLogFieldGet) {
    return this.Navvy.simpleV3<
      iBXRestMainEventlogFieldGetResult,
      iBXRestMainEventlogFieldGetResult,
      iBXRestParamEventLogFieldGet
    >([$main, $eventlog, $field, $get], param)
  }
  /**
   * Возвращает список полей записи журнала событий
   * @see https://apidocs.bitrix24.ru/api-reference/event-log/main-eventlog-field-list.html
   */
  public list(param: iBXRestParamMainEventlogFieldList = {}) {
    return this.Navvy.simpleV3<
      iBXRestMainEventlogFieldListResult,
      iBXRestMainEventlogFieldListResult,
      iBXRestParamMainEventlogFieldList
    >([$main, $eventlog, $field, $list], param)
  }
}
