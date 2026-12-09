import { Navvy } from '../../services/navvy'
import type {
  iBXRestMainEventlogGetResult,
  iBXRestMainEventlogListResult,
  iBXRestMainEventlogTailResult,
  iBXRestParamMainEventlogGet,
  iBXRestParamMainEventlogList,
  iBXRestParamMainEventlogTail
} from '../../typification/rest/eventlog/index'
import { $eventlog, $get, $list, $main, $tail } from '../../consts/part-name-methods'
import { restV3PageNav } from '../../services/navvy/sequential-navs'
import { EVENTLOG_TIMEMAN_MAX_PAGE_SIZE, PAGE_SIZE } from '../../consts/page-size'
import { BXRestNavvyEventLogField } from './field'

export class BXRestNavvyEventLog  {
  private readonly Navvy = Navvy.forCurrentContext()

  /**
   * Поля записи журнала событий (`main.eventlog.field.*`).
   */
  public readonly field = new BXRestNavvyEventLogField()
  /**
   * Возвращает запись журнала событий по идентификатору
   * @see https://apidocs.bitrix24.ru/api-reference/event-log/main-eventlog-get.html
   */
  public get(param: iBXRestParamMainEventlogGet) {
    return this.Navvy.simpleV3<
      iBXRestMainEventlogGetResult,
      iBXRestMainEventlogGetResult,
      iBXRestParamMainEventlogGet
    >([$main, $eventlog, $get], param)
  }
  /**
   * Возвращает список записей журнала событий по фильтру
   * @see https://apidocs.bitrix24.ru/api-reference/event-log/main-eventlog-list.html
   */
  public list(param: iBXRestParamMainEventlogList = {}) {
    return this.Navvy.pagNavSequentialV3<
      iBXRestMainEventlogListResult,
      iBXRestMainEventlogListResult,
      iBXRestParamMainEventlogList
    >([$main, $eventlog, $list], param, restV3PageNav(PAGE_SIZE, EVENTLOG_TIMEMAN_MAX_PAGE_SIZE))
  }
  /**
   * Возвращает новые записи журнала событий после точки отсчёта
   * @see https://apidocs.bitrix24.ru/api-reference/event-log/main-eventlog-tail.html
   */
  public tail(param: iBXRestParamMainEventlogTail = {}) {
    return this.Navvy.simpleV3<
      iBXRestMainEventlogTailResult,
      iBXRestMainEventlogTailResult,
      iBXRestParamMainEventlogTail
    >([$main, $eventlog, $tail], param)
  }
}
